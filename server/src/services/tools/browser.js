import { chromium } from "playwright";

export let browser;
export let page;

export const initializeBrowser = async () => {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({
      headless: false,
    });

    page = await browser.newPage();
  }

  return page;
};