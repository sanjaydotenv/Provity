import conversationModel from "../models/conversation.model.js";
import AppError from "../utils/app.error.js";
import generateTitle from "../services/agent/ai-title.model.js";
import messageModel from "../models/message.model.js";
import { HumanMessage, AIMessage, SystemMessage, ToolMessage } from "langchain";
import model from "../services/agent/model.service.js";
import { browserTool } from "../services/tools/BrowserTool.js";

const handleConversation = async (req, res) => {
  try {
    const { content, conversationId } = req.body;
    const { id } = req.user;

    let conversation;

    if (!conversationId) {
      const { title } = await generateTitle(content);

      conversation = await conversationModel.create({
        userId: id,
        title,
      });
    } else {
      conversation = await conversationModel.findById(conversationId);

      if (!conversation) {
        throw new AppError("Conversation not found", 404);
      }
    }

    const allMessages = await messageModel.find({
      conversationId: conversation._id,
    });

    const previousMessages = allMessages
      .map((msg) => {
        if (msg.role === "user") {
          return new HumanMessage(msg.content);
        }

        if (msg.role === "assistant") {
          return new AIMessage(msg.content);
        }

        return null;
      })
      .filter(Boolean);

    const PROVITY_SYSTEM_PROMPT = `
Your existing complete Provity system prompt here.

Keep all your existing:
- Identity instructions
- Hinglish instructions
- Personality
- Programming instructions
- AI agent behavior
- Safety instructions
- Privacy instructions
`;

    const systemMessage = new SystemMessage(PROVITY_SYSTEM_PROMPT);

    const messages = [
      systemMessage,
      ...previousMessages,
      new HumanMessage(content),
    ];

    res.setHeader("Content-Type", "text/event-stream");

    res.setHeader("Cache-Control", "no-cache, no-transform");

    res.setHeader("Connection", "keep-alive");

    res.setHeader("X-Accel-Buffering", "no");

    res.flushHeaders();

    const sendEvent = (data) => {
      res.write(`data: ${JSON.stringify(data)}\n\n`);
    };

    sendEvent({
      type: "conversation",
      conversationId: conversation._id,
      title: conversation.title,
    });

    await messageModel.create({
      role: "user",
      content,
      conversationId: conversation._id,
    });

    const tools = [browserTool];

    const toolsByName = {
      browser_tool: browserTool,
    };

    const modelWithTools = model.bindTools(tools);

    let currentMessages = [...messages];

    let assistant = "";

    const maxToolRounds = 5;

    for (let round = 0; round < maxToolRounds; round++) {
      const stream = await modelWithTools.stream(currentMessages);

      let fullChunk = null;

      for await (const chunk of stream) {
        fullChunk = fullChunk ? fullChunk.concat(chunk) : chunk;

        if (chunk.content) {
          let textContent = "";

          if (typeof chunk.content === "string") {
            textContent = chunk.content;
          } else if (Array.isArray(chunk.content)) {
            textContent = chunk.content
              .filter((item) => item.type === "text")
              .map((item) => item.text)
              .join("");
          }

          if (textContent) {
            assistant += textContent;

            sendEvent({
              type: "message",
              content: textContent,
            });
          }
        }
      }

      if (!fullChunk) {
        break;
      }

      const toolCalls = fullChunk.tool_calls || [];

      if (toolCalls.length === 0) {
        break;
      }

      currentMessages.push(fullChunk);

      for (const toolCall of toolCalls) {
        const selectedTool = toolsByName[toolCall.name];

        if (!selectedTool) {
          currentMessages.push(
            new ToolMessage({
              tool_call_id: toolCall.id,
              content: `Tool ${toolCall.name} not found`,
            }),
          );

          continue;
        }

        sendEvent({
          type: "tool_status",
          tool: toolCall.name,
          message: `Executing ${toolCall.name}...`,
        });

        let toolResult;

        try {
          toolResult = await selectedTool.invoke(toolCall.args);
        } catch (error) {
          toolResult = {
            success: false,
            message: error.message,
          };
        }

        sendEvent({
          type: "tool_result",
          tool: toolCall.name,
          result: toolResult,
        });

        const resultContent =
          typeof toolResult === "string"
            ? toolResult
            : JSON.stringify(toolResult);

        currentMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id,
            content: resultContent,
          }),
        );
      }
    }

    await messageModel.create({
      role: "assistant",
      content: assistant,
      conversationId: conversation._id,
    });

    sendEvent({
      type: "done",
    });

    res.end();
  } catch (error) {
    console.error("Conversation Error:", error);

    if (!res.headersSent) {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Something went wrong",
      });
    }

    res.write(
      `data: ${JSON.stringify({
        type: "error",
        message: error.message || "Something went wrong",
      })}\n\n`,
    );

    res.end();
  }
};

const getConversationByConversationId = async (req, res) => {
  const { conversationId } = req.params;

  if (!conversationId) {
    AppError("conversation Id is required", 401);
  }

  const conversation = await conversationModel.findById(conversationId);

  if (!conversation) {
    AppError("conversation not found", 404);
  }

  res.status(200).json({
    message: "Conversation fetched",
    conversation,
  });
};

const getAllConversationByUserId = async (req, res) => {
  const { id } = req.user;

  const conversations = await conversationModel
    .find({ userId: id })
    .sort({ createdAt: -1 });

  return res.status(200).json({
    message: "All Convesration fetched successfully",
    conversations,
  });
};

const getMessagesByConversationId = async (req, res) => {
  const { conversationId } = req.params;

  const messages = await messageModel.find({
    conversationId,
  });

  return res.status(200).json({
    message: "all messages fetched successfully",
    messages,
  });
};

export default {
  handleConversation,
  getConversationByConversationId,
  getAllConversationByUserId,
  getMessagesByConversationId,
};
