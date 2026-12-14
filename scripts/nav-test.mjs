import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("console", (m) => console.log("console", m.type(), m.text().slice(0, 300)));
page.on("pageerror", (e) => console.log("pageerror", e.message));
page.on("requestfailed", (r) => console.log("requestfailed", r.url().slice(0, 160), r.failure()?.errorText));

await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
console.log("start", page.url());
const work = page.locator("header nav a").filter({ hasText: "Work" }).first();
console.log("work href", await work.getAttribute("href"));
await work.click();
await page.waitForTimeout(2500);
console.log("after work click", page.url());
console.log("title", await page.title());

await page.goto("http://localhost:3000/en/work/biber", { waitUntil: "networkidle" });
const ar = page.locator("header > div a[href^='/ar']").first();
console.log("ar count", await ar.count());
console.log("ar href", await ar.getAttribute("href"));
await ar.click();
await page.waitForTimeout(2500);
console.log("after lang click", page.url());
console.log("dir", await page.evaluate(() => document.documentElement.dir));

await browser.close();
