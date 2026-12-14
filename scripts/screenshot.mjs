import { chromium } from "playwright";
import fs from "fs";

const [, , url = "http://localhost:3000/en", out = ".screens/test.png", full = "0"] = process.argv;

fs.mkdirSync(".screens", { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  locale: "en-US",
});
const page = await context.newPage();
page.on("console", (msg) => {
  if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
});
page.on("pageerror", (error) => console.log("PAGE ERROR:", error.message));
const response = await page.goto(url, { waitUntil: "networkidle" });
console.log("status", response?.status(), "url", page.url());
console.log("title", await page.title());
console.log("h1", await page.locator("h1").first().textContent().catch(() => "no h1"));
console.log("body height", await page.evaluate(() => document.body.scrollHeight));
console.log("html dir", await page.evaluate(() => document.documentElement.dir));
await page.waitForTimeout(1200);
await page.screenshot({ path: out, fullPage: full === "1" });
console.log("saved", out);
await browser.close();
