import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { chromium } from "playwright";

let browser;
let page;

const getBrowserPage = async () => {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({
      headless: false,
    });

    page = await browser.newPage();
  }

  if (!page || page.isClosed()) {
    page = await browser.newPage();
  }

  return page;
};

const openWebsite = async (url) => {
  const currentPage = await getBrowserPage();

  await currentPage.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  return {
    success: true,
    action: "open",
    url: currentPage.url(),
    title: await currentPage.title(),
  };
};

const searchWebsite = async (website, query) => {
  const searchUrls = {
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
    google: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
    bing: `https://www.bing.com/search?q=${encodeURIComponent(query)}`,
  };

  const url = searchUrls[website];

  if (!url) {
    throw new Error("Unsupported website");
  }

  const currentPage = await getBrowserPage();

  await currentPage.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  return {
    success: true,
    action: "search",
    website,
    query,
    url: currentPage.url(),
    title: await currentPage.title(),
  };
};

export const browserTool = tool(
  async ({ action, url, website, query }) => {
    try {
      if (action === "open") {
        if (!url) {
          return {
            success: false,
            message: "URL is required to open a website",
          };
        }

        return await openWebsite(url);
      }

      if (action === "search") {
        if (!website || !query) {
          return {
            success: false,
            message: "Website and query are required for search",
          };
        }

        return await searchWebsite(website, query);
      }

      return {
        success: false,
        message: "Invalid browser action",
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  },
  {
    name: "browser_tool",

    description: `
      Use this tool to control the browser.

      For opening YouTube without searching:
      action = "open"
      url = "https://www.youtube.com"

      For searching YouTube:
      action = "search"
      website = "youtube"
      query = the user's search query

      For opening a website, use action "open".
      For searching, use action "search".
    `,

    schema: z.object({
      action: z.enum(["open", "search"]),

      url: z.string().optional(),

      website: z.enum(["youtube", "google", "bing"]).optional(),

      query: z.string().optional(),
    }),
  },
);
