import express from "express";

import { handleVoice } from "../controllers/voice.Controller.js";
import uploadAudio from "../middlewares/uploadAudio.js";

const route = express.Router();

route.post("/voice", uploadAudio.single("audio"), handleVoice);

export default route;
