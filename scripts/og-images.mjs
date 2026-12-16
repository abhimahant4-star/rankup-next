// Share images (1200x630) for every page listed in content/seo.json: node scripts/og-images.mjs
// Run again after adding a page or changing its title. Output: public/og/<page>.jpg
import fs from "fs";
import sharp from "sharp";

const SEO = JSON.parse(fs.readFileSync("content/seo.json", "utf8"));
const OUT = "public/og";
fs.mkdirSync(OUT, { recursive: true });

export const ogName = (path) => (path === "/" ? "home" : path.slice(1).replace(/[^a-z0-9]+/gi, "-").toLowerCase());
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const FONT = 'font-family="Segoe UI, Arial, sans-serif"';

function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max) {
      lines.push(line.trim());
      line = w;
    } else line += " " + w;
  }
  return [...lines, line.trim()];
}

const logo = await sharp("public/images/rank-logo.png").resize({ height: 120 }).toBuffer();
for (const [path, [title]] of Object.entries(SEO)) {
  const heading = title.split(" | ")[0];
  const lines = wrap(heading, 24).slice(0, 3);
  const size = lines.length > 2 ? 64 : 76;
  const top = 330 - ((lines.length - 1) * size * 1.15) / 2;
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="0.15" cy="0.1" r="1"><stop offset="0" stop-color="#123d12"/><stop offset="0.6" stop-color="#050805"/></radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#39ff14" stroke-opacity="0.07"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1080" cy="560" r="260" fill="#39ff14" opacity="0.08"/>
  <rect x="64" y="0" width="120" height="8" fill="#39ff14"/>
  ${lines.map((l, i) => `<text x="64" y="${top + i * size * 1.15}" font-size="${size}" font-weight="700" fill="#f2f7f2" ${FONT}>${esc(l)}</text>`).join("")}
  <text x="64" y="556" font-size="30" fill="#39ff14" font-weight="600" ${FONT}>Mohali · Chandigarh · Patiala · Kharar</text>
  <text x="64" y="596" font-size="26" fill="#a3b3a3" ${FONT}>rankupdigitaly.com  ·  +91 62846-86544</text>
</svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: logo, left: 64, top: 48 }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/${ogName(path)}.jpg`);
}
console.log(`${Object.keys(SEO).length} share images in ${OUT}`);
