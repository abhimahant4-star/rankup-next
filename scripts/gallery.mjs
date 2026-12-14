// Adds photos to the gallery: node scripts/gallery.mjs <folder>
// Every .jpg/.jpeg/.png/.webp in the folder is compressed into public/images/gallery and listed first in
// content/gallery.json. A file name containing "certificate" puts the photo in the Certification section. The file name becomes the description, so "kharar-office-opening.jpg" reads
// "Kharar office opening". Adding the same file name again replaces that photo.
import fs from "fs";
import path from "path";
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Usage: node scripts/gallery.mjs <folder with photos>");
const DATA = "content/gallery.json";
const OUT = "public/images/gallery";
fs.mkdirSync(`${OUT}/thumbs`, { recursive: true });

const gallery = JSON.parse(fs.readFileSync(DATA, "utf8"));
const added = [];
for (const file of fs.readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  const name = path.parse(file).name;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const out = await sharp(path.join(src, file)).rotate().resize({ width: 1400, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 76 }).toFile(`${OUT}/${id}.webp`);
  // Camera names such as IMG_2041 say nothing, so those get a general description.
  const words = name.replace(/[-_]+/g, " ").trim();
  const alt = /^(img|dsc|photo|image|whatsapp|screenshot|\d)/i.test(words) ? "Students and events at Rank Up Digitaly" : words[0].toUpperCase() + words.slice(1);
  added.push({ src: `/images/gallery/${id}.webp`, alt, width: out.width, height: out.height, ...(/certificat/i.test(name) && { category: "certification" }) });
  console.log(`${file} -> ${id}.webp`, `${(out.size / 1024) | 0} KB`);
}
const replaced = new Set(added.map((a) => a.src));
gallery.images = [...added, ...gallery.images.filter((g) => !replaced.has(g.src))];
// The grid shows 640px thumbnails; the full photo loads only when it is opened.
for (const g of gallery.images) {
  const thumb = `/images/gallery/thumbs/${path.parse(g.src).name}.webp`;
  if (g.thumb && !replaced.has(g.src)) continue;
  await sharp(`public${g.src}`).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`public${thumb}`);
  g.thumb = thumb;
}
fs.writeFileSync(DATA, JSON.stringify(gallery, null, 2) + "\n");
console.log(`${added.length} photos added, ${gallery.images.length} in the gallery`);
