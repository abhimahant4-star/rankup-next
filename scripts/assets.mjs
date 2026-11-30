// Copies the images/icons/videos the site uses into public/, converting photos to compressed WebP.
import fs from "fs";
import path from "path";
import sharp from "sharp";
import { OLD } from "./lib.mjs";

const PUB = path.resolve("public");
const img = path.join(OLD, "images");
fs.mkdirSync(path.join(PUB, "images"), { recursive: true });

const photos = [
  "one.jpeg", "two.jpeg", "three.jpeg", "four.jpeg", "five.jpeg",
  "newone.jpeg", "newtwo.jpeg", "newthree.jpeg", "newfour.jpeg",
  "new-one.jpg", "new-two.jpg", "new-three.jpg", "new-four.jpg",
  "firstwork.png", "a1pro.png", "strat up.png", "bloodcare.png", "corprote.png",
];
for (const f of photos) {
  const out = path.join(PUB, "images", f.replace(/\s+/g, "-").replace(/\.(jpe?g|png)$/i, ".webp"));
  const info = await sharp(path.join(img, f)).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
  console.log(f.padEnd(18), `${(fs.statSync(path.join(img, f)).size / 1024) | 0}KB ->`, `${(info.size / 1024) | 0}KB`, `${info.width}x${info.height}`);
}

// Logo: keep a PNG (used in schema / Open Graph) plus a WebP for the header.
fs.copyFileSync(path.join(img, "rank-logo.png"), path.join(PUB, "images", "rank-logo.png"));
const logo = await sharp(path.join(img, "rank-logo.png")).resize({ height: 160, withoutEnlargement: true }).webp({ quality: 90 }).toFile(path.join(PUB, "images", "rank-logo.webp"));
console.log("logo", logo.width, logo.height);

fs.mkdirSync(path.join(PUB, "icons"), { recursive: true });
for (const f of fs.readdirSync(path.join(OLD, "icons"))) fs.copyFileSync(path.join(OLD, "icons", f), path.join(PUB, "icons", f));

fs.mkdirSync(path.join(PUB, "videos"), { recursive: true });
for (const f of ["one.mp4", "nine.mp4"]) fs.copyFileSync(path.join(OLD, "videos", f), path.join(PUB, "videos", f));

// Favicons for the App Router file conventions.
fs.copyFileSync(path.join(OLD, "fav-icon", "U-favicon-64.png"), path.resolve("app", "icon.png"));
fs.copyFileSync(path.join(OLD, "fav-icon", "U-favicon-512.png"), path.resolve("app", "apple-icon.png"));
for (const f of ["favicon.ico", "file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg"]) {
  for (const dir of ["app", "public"]) fs.rmSync(path.resolve(dir, f), { force: true });
}
console.log("assets done");
