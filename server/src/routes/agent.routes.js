import { Router } from "express";
import chatController from "../controllers/chat.controller.js";
import { authentication } from "../middlewares/authentication.middleware.js";


const route = Router();

route.post("/chat", authentication, chatController.handleConversation);

route.get("/get-conversation/:conversationId" , authentication , chatController.getConversationByConversationId)

route.get("/get-all-conversation" , authentication , chatController.getAllConversationByUserId)

route.get("/get-all-messages/:conversationId" , authentication , chatController.getMessagesByConversationId)



export default route;
