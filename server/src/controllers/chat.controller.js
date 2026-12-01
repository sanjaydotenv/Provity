import conversationModel from "../models/conversation.model.js";
import AppError from "../utils/app.error.js";
import generateTitle from "../services/agent/ai-title.model.js";
import messageModel from "../models/message.model.js";
import { HumanMessage, AIMessage } from "langchain";
import model from "../services/agent/model.service.js";

const handleConversation = async (req, res) => {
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
      AppError("Conversation not found", 404);
    }
  }

  const allMessages = await messageModel.find({
    conversationId: conversation._id,
  });

  const previousMessages = allMessages.map((msg) => {
    if (msg.role === "user") {
      return new HumanMessage(msg.content);
    }

    if (msg.role === "assistant") {
      return new AIMessage(msg.content);
    }

    return null;
  });

  const messages = [...previousMessages, new HumanMessage(content)];

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  res.write(
    `data: ${JSON.stringify({
      conversationId: conversation._id,
      title: conversation.title,
    })}
    `,
  );

  await messageModel.create({
    role: "user",
    content,
    conversationId: conversation._id,
  });

  const stream = await model.stream(messages);

  let assistant = "";
  for await (const chunk of stream) {
    if (chunk.content) {
      assistant += chunk.content;
      res.write(`data: ${JSON.stringify(chunk.content)}\n\n`);
    }
  }

  res.end();

  await messageModel.create({
    role: "assistant",
    content: assistant,
    conversationId: conversation._id,
  });
};

export default { handleConversation };
