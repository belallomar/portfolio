import { chromium } from "playwright";

const routes = ["/en", "/en/work", "/en/work/biber", "/en/work/hive-mind-simulation", "/en/work/cyberbullying-detector", "/en/work/diabetes-prediction", "/en/work/mouslim-ordering", "/en/work/sama3ly", "/en/work/little-broker", "/en/work/mediator", "/en/about", "/en/leadership", "/en/gallery", "/en/contact", "/en/resume", "/ar", "/ar/work", "/ar/about", "/ar/leadership", "/ar/gallery", "/ar/contact", "/ar/resume"];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
for (const route of routes) {
  await page.goto(`http://localhost:3000${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 800) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  const bad = await page.evaluate(() =>
    [...document.images]
      .filter((img) => getComputedStyle(img.parentElement).position === "static")
      .map((img) => ({
        src: img.getAttribute("src")?.slice(0, 90),
        alt: img.alt.slice(0, 40),
        parent: img.parentElement.className?.toString().slice(0, 120),
      })),
  );
  if (bad.length) {
    console.log(`\n== ${route} ==`);
    for (const item of bad) console.log(JSON.stringify(item));
  }
}
await browser.close();
