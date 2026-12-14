import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const warnings = [];
page.on("console", (m) => {
  if (m.type() === "warning" || m.type() === "error") warnings.push(m.type() + ": " + m.text().slice(0, 220));
});
await page.goto("http://localhost:3000/en/work/biber", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll("img")];
  return imgs.map((img) => {
    let el = img;
    // find closest ancestor that is a direct parent in the image's wrapper
    const parent = img.parentElement;
    const chain = [];
    let node = img;
    for (let i = 0; i < 4 && node; i++) {
      const s = getComputedStyle(node);
      chain.push({ tag: node.tagName, cls: node.className?.toString?.().slice(0, 60), pos: s.position });
      node = node.parentElement;
    }
    return { src: img.getAttribute("src").slice(0, 70), chain };
  });
});
console.log(JSON.stringify(info, null, 1).slice(0, 6000));
console.log("WARNINGS:", warnings);
await browser.close();
