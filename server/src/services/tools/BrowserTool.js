import { tool } from "langchain";
import { exec } from "child_process";
import * as z from "zod";

export const openBrowser = tool(
  async ({ browserName, url, query }) => {
    if (!url && !query) {
      exec(`start ${browserName || "brave"}`);
      return "Brave browser opened successfully";
    }

    if (!url && query) {
      url = "https://www.youtube.com";
    }

    const searchUrl = query
      ? `${url}/results?search_query=${encodeURIComponent(query)}`
      : url;

    exec(`start ${browserName || "brave"} "${searchUrl}"`);

    return `Successfully opened ${searchUrl}`;
  },
  {
    name: "open_browser",

    description: `Open Brave browser or a website in the browser.

      Use this tool when the user asks to:
      - Open Brave
      - Open YouTube
      - Open Instagram
      - Open LinkedIn
      - Open Google
      - Search something on YouTube

      If the user only asks to open the browser,
      call the tool without url and query.

      If the user asks to open a website,
      provide its URL.

      If the user asks to search on YouTube,
      provide the YouTube URL and search query.`,

    schema: z.object({
      browserName: z
        .string()
        .optional()
        .describe("Name of the browser to open"),
      url: z.string().optional().describe("Website URL to open"),
      query: z.string().optional().describe("What to search"),
    }),
  },
);
