import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
page.on("pageerror", (e) => console.log("pageerror", e.message));
page.on("console", (m) => {
  if (m.type() === "error") console.log("console error", m.text().slice(0, 300));
});
await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
await page.locator("header button[aria-controls='mobile-menu']").click();
await page.waitForTimeout(800);
const menu = page.locator("#mobile-menu");
console.log("visible", await menu.isVisible());
const gallery = menu.locator("nav a", { hasText: "Gallery" }).first();
console.log("gallery href", await gallery.getAttribute("href"), "count", await gallery.count());
const box = await gallery.boundingBox();
console.log("box", box);
await gallery.click();
await page.waitForTimeout(3000);
console.log("url", page.url(), "menu visible", await menu.isVisible(), "aria-hidden", await menu.getAttribute("aria-hidden"));
await page.screenshot({ path: ".screens/mobile-after-menu-gallery.png" });

// try again with force and observe URL progressively
await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
await page.locator("header button[aria-controls='mobile-menu']").click();
await page.waitForTimeout(700);
await page.locator("#mobile-menu nav a", { hasText: "Work" }).first().click({ force: true });
await page.waitForTimeout(3000);
console.log("url forced", page.url());
await browser.close();
