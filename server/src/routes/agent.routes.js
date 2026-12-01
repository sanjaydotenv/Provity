import { Router } from "express";
import chatController from "../controllers/chat.controller.js";
import { authentication } from "../middlewares/authentication.middleware.js";

const route = Router();

route.post("/chat", authentication, chatController.handleConversation);

route.get("/get-conversation/:conversationId" , authentication , chatController.getConversationByConversationId)

route.get("/get-all-conversation" , authentication , chatController.getAllConversationByUserId)

export default route;
