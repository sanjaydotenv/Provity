import conversationModel from "../models/conversation.model.js";
import AppError from "../utils/app.error.js";
import generateTitle from "../services/agent/ai-title.model.js";

const handleConversation = async (req, res) => {
  const { content, conversationId } = req.body;
  const { id } = req.user;

  if (!conversationId) {
    const title = await generateTitle(content)
    console.log(title)
  }
};
