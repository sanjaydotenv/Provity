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

  const previousMessages = messageModel
    .find({
      conversationId: conversation._id,
    })
    .map((msg) => {
      if (msg.role === "user") {
        return new HumanMessage(msg.content);
      }

      if (msg.role === "assistant") {
        return new AIMessage(msg.content);
      }

      return null;
    });

  const messages = [...previousMessages, new HumanMessage(content)];

  const response = await model.invoke(messages);

  console.log(response)
  res.status(200).json({
    message: response,
  });
};

export default { handleConversation };
