import { ChatGroq } from "@langchain/groq";
import { _config } from "../../config/config.js";

const model = new ChatGroq({
  model: "openai/gpt-oss-120b",
  apiKey: _config.GROQ_API_KEY,
});

export default model;
