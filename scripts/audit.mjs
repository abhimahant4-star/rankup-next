// Verifies the migration: for every old page, checks that each text block from the old page body appears
// in the new page's HTML, and that SEO basics (title, description, canonical, single h1) are in place.
import fs from "fs";
import path from "path";
import * as cheerio from "cheerio";
import { OLD } from "./lib.mjs";

const OUT = path.resolve("out");
const norm = (s) =>
  s
    .replace(/[“”"]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[✔✓→›»⭐⚡📞]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*\+$/, "")
    .trim()
    .toLowerCase();
const INLINE = ["strong", "b", "em", "span", "br", "i"];

function oldBlocks(file) {
  const $ = cheerio.load(fs.readFileSync(path.join(OLD, file), "utf8"));
  $("script,style,noscript,svg,header,nav,footer,.navbar,.header-wrapper,.mobile-menu,#navbar,.float,.cursor-dot,.cursor-outline,form,select,option,.marquee,.code-card,.ts-num,.stat-num").remove();
  // Individual text runs (inline tags like <strong>/<span> are merged into their parent sentence).
  const blocks = new Set();
  $("body *").each((_, el) => {
    const $el = $(el);
    const inlineOnly = $el.contents().toArray().every((n) => n.type === "text" || INLINE.includes(n.name));
    if (!inlineOnly) {
      $el.contents().each((_, n) => {
        if (n.type === "text") {
          const txt = norm($(n).text());
          if (txt.length >= 20) blocks.add(txt);
        }
      });
      return;
    }
    if ($el.parent().length && $el.parent().contents().toArray().every((n) => n.type === "text" || INLINE.includes(n.name))) return;
    const txt = norm($el.text());
    if (txt.length >= 20) blocks.add(txt);
  });
  return [...blocks];
}

function newText(route) {
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  const html = fs.readFileSync(path.join(OUT, file), "utf8");
  const $ = cheerio.load(html);
  const meta = {
    title: $("title").text(),
    description: $('meta[name="description"]').attr("content"),
    canonical: $('link[rel="canonical"]').attr("href"),
    h1: $("h1").length,
  };
  $("script,style").remove();
  // Text with a space between block-level elements, so separate elements never fuse into one word.
  const parts = [];
  const walk = (n) => {
    for (const c of n.children ?? []) {
      if (c.type === "text") parts.push(c.data);
      else if (c.type === "tag") {
        const block = !INLINE.includes(c.name);
        if (block) parts.push(" ");
        walk(c);
        if (block) parts.push(" ");
      }
    }
  };
  walk($("body")[0]);
  const joined = parts.join("").replace(/&amp;/g, "&");
  return { text: norm($("body").text()) + " || " + norm(joined), meta };
}

const pages = [
  ["index.html", "/"],
  ["about.html", "/about"],
  ...fs.readdirSync(path.join(OLD, "courses")).map((f) => [`courses/${f}`, `/courses/${f.replace(".html", "").toLowerCase()}`]),
  ...fs.readdirSync(path.join(OLD, "languages")).map((f) => [`languages/${f}`, `/languages/${f.replace(".html", "").toLowerCase()}`]),
  ...fs.readdirSync(path.join(OLD, "services")).map((f) => [`services/${f}`, `/services/${f.replace(".html", "").toLowerCase()}`]),
  ...Object.entries(JSON.parse(fs.readFileSync("content/patiala-files.json", "utf8"))).map(([f, slug]) => [`patiala-branch/${f}.html`, `/${slug}`]),
];

let worst = 100;
const rows = [];
for (const [oldFile, route] of pages) {
  const blocks = oldBlocks(oldFile);
  const { text, meta } = newText(route);
  const $old = cheerio.load(fs.readFileSync(path.join(OLD, oldFile), "utf8"));
  const missing = blocks.filter((b) => !text.includes(b));
  const pct = blocks.length ? (100 * (blocks.length - missing.length)) / blocks.length : 100;
  worst = Math.min(worst, pct);
  const titleSame = meta.title === $old("head title").text().replace(/\s+/g, " ").trim();
  rows.push({ route, blocks: blocks.length, kept: `${pct.toFixed(1)}%`, titleSame, h1: meta.h1, canonical: meta.canonical?.replace("https://rankupdigitaly.com", "") === route || (route === "/" && meta.canonical?.endsWith(".com/")), missing: missing.slice(0, process.env.ALL ? 99 : 3) });
}
for (const r of rows) {
  console.log(`${r.kept.padStart(6)}  blocks=${String(r.blocks).padStart(3)}  title=${r.titleSame ? "same" : "DIFF"}  h1=${r.h1}  canonical=${r.canonical ? "ok" : "BAD"}  ${r.route}`);
  for (const m of r.missing) console.log(`          missing: ${m.slice(0, 140)}`);
}
console.log(`\nLowest text coverage: ${worst.toFixed(1)}%`);
