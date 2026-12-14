import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://localhost:3000/en", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);

const info = await page.evaluate(() => {
  const imgs = [...document.images].map((img) => {
    const r = img.getBoundingClientRect();
    return {
      src: img.currentSrc,
      alt: img.alt,
      complete: img.complete,
      natural: [img.naturalWidth, img.naturalHeight],
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    };
  });
  const sections = [...document.querySelectorAll("section, header, footer, div.marquee")].map((el) => {
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName,
      id: el.id,
      cls: el.className?.toString().slice(0, 100),
      rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)],
    };
  });
  return {
    imgs: imgs.slice(0, 30),
    sections: sections.filter((s) => s.rect[3] > 1500 || s.rect[2] > 1600).slice(0, 30),
    body: document.body.getBoundingClientRect().toJSON(),
    html: document.documentElement.getBoundingClientRect().toJSON(),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
