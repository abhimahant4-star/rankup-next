// Turns original photos into public/photos/<id>.webp (16:9, up to 800x450, never enlarged). Usage: node scripts/photos.mjs <folder>
// The folder holds one image per id listed in lib/photos.ts, e.g. react.jpg, ai.png. Others are ignored.
//
// Current photos are from Unsplash (free licence, no credit required), images.unsplash.com/photo-<n>:
//   digital-marketing 1432888498266-38ffec3eaf0a, computer 1516321318423-f06f85e504b3, ai 1677442136019-21780ecad995,
//   diploma 1554224155-6726b3ff858f, react 1633356122544-f134324a6cee, full-stack 1555066931-4365d14bab8c,
//   web-design 1547658719-da2b51169166, ui-ux 1581291518857-4e27b48ff24e, seo 1460925895917-afdab827c52f,
//   graphic-design 1626785774573-4b799315345d, web-development 1498050108023-c5249f4df085, training 1542744094-3a31f272c490,
//   google-ads 1551288049-bebda4e38f71, social-media 1562577309-4932fdd64cd1, lead-generation 1557804506-669a67965ba0,
//   ecommerce 1556742049-0cfed4f6a45d, redesign 1587440871875-191322ee64b0, branch-patiala 1522202176988-66273c2fd55f,
//   branch-kharar 1523240795612-9a054b0db644, laptop-code 1517694712202-14dd9538aa97, colours 1561070791-2526d30994b5,
//   dark-code 1571171637578-41bc2dd41cd2, tablet-wireframe 1586717791821-3f44a563fa4c, source-code 1593720213428-28a5b9e94613
// The own-* photos are Rank Up Digitaly's own pictures, cropped from public/images.
import fs from "fs";
import path from "path";
import sharp from "sharp";

// Portrait photos where the automatic crop misses the subject: how far down (0-1) the 16:9 crop starts.
const CROP_TOP = { "own-certificate": 0.33, "own-mentor": 0.22, "own-lab": 0.34 };

const src = process.argv[2];
if (!src) throw new Error("Usage: node scripts/photos.mjs <folder with <id>.jpg files>");
const ids = [...fs.readFileSync("lib/photos.ts", "utf8").split("} as const")[0].matchAll(/^ {2}"?([a-z-]+)"?: "/gm)].map((m) => m[1]).filter((id) => !id.startsWith("art-"));
fs.mkdirSync("public/photos", { recursive: true });
const missing = [];
for (const id of ids) {
  const file = fs.readdirSync(src).find((f) => path.parse(f).name === id && /\.(jpe?g|png|webp)$/i.test(f));
  if (!file) {
    missing.push(id);
    continue;
  }
  const { width, height } = await sharp(path.join(src, file)).metadata();
  const w = Math.min(800, width);
  const img = sharp(path.join(src, file)).rotate();
  if (id in CROP_TOP) img.extract({ left: 0, top: Math.round(height * CROP_TOP[id]), width, height: Math.round((width * 9) / 16) });
  const out = await img.resize(w, Math.round((w * 9) / 16), { fit: "cover", position: "attention" }).webp({ quality: 80 }).toFile(`public/photos/${id}.webp`);
  console.log(id.padEnd(20), `${(out.size / 1024) | 0} KB`);
}
if (missing.length) console.log("No source photo for:", missing.join(", "));
