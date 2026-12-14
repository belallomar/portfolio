import { chromium } from "playwright";
import fs from "fs";

const [, , url, prefix = "mobile", widthArg = "390", heightArg = "844", ...offsets] = process.argv;

fs.mkdirSync(".screens", { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: Number(widthArg), height: Number(heightArg) },
  deviceScaleFactor: 1,
  isMobile: Number(widthArg) < 700,
  hasTouch: Number(widthArg) < 700,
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
  if (y === -1) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: /menu|قائمة/i }).click().catch(async () => {
      await page.locator("header button").last().click();
    });
    await page.waitForTimeout(500);
  } else {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(600);
  }
  const file = `.screens/${prefix}-${String(y).padStart(5, "0")}.png`;
  await page.screenshot({ path: file });
  console.log("saved", file);
  if (y === -1) {
    await page.getByRole("button", { name: /close|إغلاق/i }).click().catch(async () => {
      await page.locator("#mobile-menu button").first().click();
    });
    await page.waitForTimeout(400);
  }
}

await browser.close();
