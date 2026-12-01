import { ChatGroq } from "@langchain/groq";
import { _config } from "../../config/config.js";
import * as z from "zod";
import { SystemMessage, HumanMessage } from "langchain";

const titleModel = new ChatGroq({
  model: "qwen/qwen3.8-27b",
  apiKey: _config.GROQ_API_KEY,
});

const structureModel = titleModel.withStructuredOutput(
  z.object({
    title: z
      .string()
      .min(1)
      .max(60)
      .describe(
        "The title of the conversation on the basis of the user's message",
      ),
  }),
);

const generateTitle = async (content) => {
  const systemMessage = new SystemMessage(`
         You are an AI assistant that generates a concise and relevant title for a conversation based on the user's message.

        ## Follow these guidelines:
        - The title should be concise and relevant to the user's message.
        - The title should be no longer than 60 characters.
        - Avoid using generic titles like "Chat" or "Conversation".
        - Focus on the main topic or intent of the user's message.
        
        
        `);

  const humanMessage = new HumanMessage(content);

  const title = await structureModel.invoke([systemMessage, humanMessage]);

  return title;
};

export default generateTitle;
