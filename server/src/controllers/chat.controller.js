import conversationModel from "../models/conversation.model.js";
import AppError from "../utils/app.error.js";
import generateTitle from "../services/agent/ai-title.model.js";

const handleConversation = async (req, res) => {
  const { content, conversationId } = req.body;
  const { id } = req.user;

  if (!conversationId) {
    const { title } = await generateTitle(content);
    await conversationModel.create({
      userId: id,
      title,
    });
  } else {
    const isConversationExists =
      await conversationModel.findById(conversationId);

      if (!isConversationExists){
        AppError("Conversation not found" , 404)
      }
  }
};

export default { handleConversation };
