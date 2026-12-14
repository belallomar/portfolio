import { chromium } from "playwright";
import fs from "fs";

const [, , url, prefix = "shot", widthArg = "1440", heightArg = "1000", ...offsets] = process.argv;

fs.mkdirSync(".screens", { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: Number(widthArg), height: Number(heightArg) },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
page.on("console", (msg) => {
  if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
});
page.on("pageerror", (error) => console.log("PAGE ERROR:", error.message));
const response = await page.goto(url, { waitUntil: "networkidle" });
console.log("status", response?.status(), "url", page.url());
console.log("title", await page.title());
console.log("dir", await page.evaluate(() => document.documentElement.dir));

const height = await page.evaluate(() => document.body.scrollHeight);
console.log("body height", height);

// Warm lazy-loaded images by scrolling through the page.
const step = Math.round(Number(heightArg) * 0.8);
for (let y = 0; y < height; y += step) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(120);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);

const positions = offsets.length ? offsets.map((value) => Math.round(Number(value))) : [0];
for (let i = 0; i < positions.length; i++) {
  const y = positions[i];
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(700);
  const file = `.screens/${prefix}-${String(y).padStart(5, "0")}.png`;
  await page.screenshot({ path: file });
  console.log("saved", file);
}

await browser.close();
