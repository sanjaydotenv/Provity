import { Router } from "express";
import chatController from "../controllers/chat.controller.js";

const route = Router();

route.post("/chat", chatController.handleConversation);

export default route;
