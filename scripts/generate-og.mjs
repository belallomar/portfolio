import sharp from "sharp";
import fs from "fs";
import path from "path";

const root = process.cwd();
const W = 1200;
const H = 630;

const grid = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#f3efe5" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
    <radialGradient id="glow" cx="82%" cy="12%" r="55%">
      <stop offset="0%" stop-color="#c9f36a" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#c9f36a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="2%" cy="100%" r="50%">
      <stop offset="0%" stop-color="#1d7a5f" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#1d7a5f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0b1411"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <circle cx="75" cy="70" r="4" fill="#c9f36a"/>
  <text x="92" y="76" fill="#c9f36a" font-family="Consolas, 'Courier New', monospace" font-size="14" letter-spacing="3.4">AI &amp; MACHINE LEARNING ENGINEER</text>

  <text x="70" y="282" fill="#f3efe5" font-family="Georgia, 'Times New Roman', serif" font-size="148" letter-spacing="-6">Belal</text>
  <text x="70" y="424" fill="#c9f36a" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="148" letter-spacing="-6">Walid</text>

  <path d="M72 474H584" stroke="#f3efe5" stroke-opacity="0.22" stroke-width="1"/>
  <text x="72" y="508" fill="#f3efe5" fill-opacity="0.62" font-family="Arial, Helvetica, sans-serif" font-size="21">Founder of Biber · autonomous mobility · applied AI</text>

  <text x="72" y="574" fill="#c9f36a" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">99.96%</text>
  <text x="152" y="574" fill="#f3efe5" fill-opacity="0.38" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">FLEET SERVICE</text>
  <text x="310" y="574" fill="#c9f36a" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">150K</text>
  <text x="365" y="574" fill="#f3efe5" fill-opacity="0.38" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">EGP GRANT</text>
  <text x="500" y="574" fill="#c9f36a" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">3×</text>
  <text x="530" y="574" fill="#f3efe5" fill-opacity="0.38" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="1.6">PODIUM</text>

  <text x="1128" y="592" fill="#f3efe5" fill-opacity="0.28" font-family="Consolas, 'Courier New', monospace" font-size="12" letter-spacing="2" text-anchor="end">ISMAILIA · EGYPT</text>
</svg>`;

const archPath = "M0 200 A200 200 0 0 1 400 200 L400 500 Q400 540 360 540 L40 540 Q0 540 0 500 Z";
const mask = Buffer.from(
  `<svg width="400" height="540" xmlns="http://www.w3.org/2000/svg"><path d="${archPath}" fill="#fff"/></svg>`,
);
const border = Buffer.from(
  `<svg width="400" height="540" xmlns="http://www.w3.org/2000/svg"><path d="${archPath}" fill="none" stroke="#c9f36a" stroke-opacity="0.5" stroke-width="2"/></svg>`,
);

const portrait = await sharp(path.join(root, "public/images/portrait/hero.webp"))
  .rotate()
  .resize(400, 540, { fit: "cover", position: "top" })
  .toBuffer();

const maskedPortrait = await sharp(portrait)
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp(Buffer.from(grid))
  .composite([
    { input: maskedPortrait, left: 700, top: 45 },
    { input: border, left: 700, top: 45 },
  ])
  .jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
  .toFile(path.join(root, "public/og.jpg"));

const icon = fs.readFileSync(path.join(root, "app/icon.svg"));
await sharp(icon).resize(180, 180).png().toFile(path.join(root, "app/apple-icon.png"));

console.log("Generated public/og.jpg and app/apple-icon.png");
