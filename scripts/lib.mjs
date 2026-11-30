// Shared helpers for extracting content from the old static site.
import * as cheerio from "cheerio";
import fs from "fs";

export const OLD = String.raw`C:\real projects\rank-up-final\rank-up`;

export function load(file) {
  return cheerio.load(fs.readFileSync(file, "utf8"));
}

/** Plain text with collapsed whitespace. */
export function t($el) {
  if (!$el || !$el.length) return "";
  return $el.first().text().replace(/\s+/g, " ").trim();
}

/** Text of the element itself, excluding child elements matching `skip`. */
export function own($, $el, skip = "span,i") {
  if (!$el || !$el.length) return "";
  const c = $el.first().clone();
  c.find(skip).remove();
  return c.text().replace(/\s+/g, " ").trim();
}

const ALLOWED = new Set(["strong", "b", "em", "br", "span", "a"]);

/** Inner HTML restricted to inline tags, whitespace collapsed. */
export function h($, $el) {
  if (!$el || !$el.length) return "";
  const c = $el.first().clone();
  c.find("i.fas, i.fa, i.fab, i.fa-solid, i.fa-brands, svg").remove();
  c.find("*").each((_, el) => {
    const tag = el.tagName?.toLowerCase();
    if (!ALLOWED.has(tag)) {
      $(el).replaceWith($(el).contents());
      return;
    }
    const keep = tag === "a" ? { href: el.attribs.href } : {};
    el.attribs = keep;
    if (tag === "b") el.tagName = "strong";
  });
  return c
    .html()
    .replace(/\s+/g, " ")
    .replace(/\s*<br\s*\/?>\s*/g, "<br>")
    .replace(/<(strong|span|em)>\s+/g, "<$1>")
    .replace(/\s+<\/(strong|span|em)>/g, "</$1>")
    .trim();
}

export function meta($) {
  const m = (sel) => $(sel).attr("content")?.replace(/\s+/g, " ").trim() || undefined;
  return {
    title: t($("head title")),
    description: m('meta[name="description"]'),
    keywords: m('meta[name="keywords"]'),
    ogTitle: m('meta[property="og:title"]'),
    ogDescription: m('meta[property="og:description"]'),
    robots: m('meta[name="robots"]'),
  };
}

/** Font Awesome class -> icon key (resolved to lucide on the front end). */
export function fa($el) {
  const cls = $el.find("i").first().attr("class") || "";
  const m = cls.match(/fa-(?!solid|regular|brands|fw)([a-z0-9-]+)/);
  return m ? m[1] : undefined;
}

export function stats($, $scope, item, num, label) {
  return $scope
    .find(item)
    .map((_, s) => ({ value: t($(s).find(num)), label: t($(s).find(label)) }))
    .get();
}

export function write(file, data) {
  fs.mkdirSync(file.replace(/[\\/][^\\/]+$/, ""), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}
