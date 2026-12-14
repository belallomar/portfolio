import { chromium } from "playwright";
import fs from "fs";

fs.mkdirSync(".screens", { recursive: true });
const browser = await chromium.launch();

// 1. Lightbox on gallery
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3000/en/gallery", { waitUntil: "networkidle" });
  const first = page.locator("main button[aria-label^='Photo']").first();
  await first.scrollIntoViewIfNeeded();
  await first.click();
  await page.waitForTimeout(600);
  const dialog = page.locator("[role=dialog]:visible");
  console.log("dialog visible", await dialog.isVisible());
  console.log("counter", (await dialog.locator("span.mono").first().textContent())?.trim());
  await page.screenshot({ path: ".screens/lightbox-en.png" });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  console.log("counter after next", (await dialog.locator("span.mono").first().textContent())?.trim());
  console.log("caption", (await dialog.locator("p").last().textContent())?.trim());
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  console.log(
    "open dialogs after escape",
    await page.evaluate(() =>
      [...document.querySelectorAll("[role=dialog]")].filter((d) => d.getAttribute("aria-hidden") === "false").length,
    ),
  );
  console.log("focus restored", await page.evaluate(() => document.activeElement?.getAttribute("aria-label")));
  console.log("errors", errors);
  await page.close();
}

// 2. Locale switch on a case study
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto("http://localhost:3000/en/work/biber", { waitUntil: "networkidle" });
  const link = page.getByRole("link", { name: /العربية|Arabic/i }).first();
  await link.click({ trial: false }).catch(async () => {
    await page.locator("header a[href*='/ar/']").first().click();
  });
  await page.waitForLoadState("networkidle");
  console.log("locale switch url", page.url());
  console.log("dir", await page.evaluate(() => document.documentElement.dir));
  console.log("h1", await page.locator("h1").first().textContent());
  await page.screenshot({ path: ".screens/locale-switch-ar.png" });
  await page.close();
}

// 3. Contact mailto
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto("http://localhost:3000/en/contact", { waitUntil: "networkidle" });
  const requests = [];
  page.on("request", (req) => {
    if (req.url().startsWith("mailto:")) requests.push(req.url());
  });
  await page.fill("input[name=name]", "QA Tester");
  await page.fill("input[name=email]", "qa@example.com");
  await page.fill("input[name=subject]", "Hello from QA");
  await page.fill("textarea[name=message]", "Testing the composer.");
  await page.click("button[type=submit]");
  await page.waitForTimeout(800);
  console.log("mailto captured", requests);
  console.log("form note", (await page.locator("form p").last().textContent())?.trim());
  await page.close();
}

// 4. Mobile menu
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
  await page.locator("header button").last().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: ".screens/mobile-menu-open.png" });
  const menu = page.locator("#mobile-menu");
  console.log("menu visible", await menu.isVisible().catch(() => false));
  const gallery = menu.getByRole("link", { name: /gallery/i }).first();
  await gallery.click();
  await page.waitForLoadState("networkidle");
  console.log("menu nav url", page.url());
  console.log("menu visible after nav", await menu.isVisible().catch(() => false));
  await page.close();
}

// 5. Narrow header 320
{
  const page = await browser.newPage({ viewport: { width: 320, height: 700 } });
  await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
  await page.screenshot({ path: ".screens/narrow-320.png" });
  console.log("320 overflow", await page.evaluate(() => document.documentElement.scrollWidth));
  await page.close();
}

await browser.close();
