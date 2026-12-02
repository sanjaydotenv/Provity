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
