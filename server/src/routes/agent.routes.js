import { Router } from "express";
import chatController from "../controllers/chat.controller.js";
import { authentication } from "../middlewares/authentication.middleware.js";

const route = Router();

route.post("/chat", authentication, chatController.handleConversation);

export default route;
