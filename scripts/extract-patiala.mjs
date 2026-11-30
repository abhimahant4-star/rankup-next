// Extracts the Patiala branch course pages into content/patiala/*.json as an ordered list of blocks.
import fs from "fs";
import path from "path";
import { OLD, load, t, own, h, meta, write } from "./lib.mjs";

const DIR = path.join(OLD, "patiala-branch");
const OUT = path.resolve("content/patiala");

const ico = ($, $el) => ($el.find("use").first().attr("href") || "").replace("#i-", "") || undefined;
const link = ($, a) => ({ label: t($(a)), href: $(a).attr("href") || "#" });
const cards = ($, $s) =>
  $s
    .find("article.card")
    .map((_, c) => ({
      icon: ico($, $(c).find(".ico")),
      label: t($(c).find(".ltr")) || undefined,
      title: t($(c).find("h3")),
      text: t($(c).find("p")),
      note: t($(c).find("em").not(".tag")) || undefined,
      tag: t($(c).find("em.tag")) || undefined,
    }))
    .get();

function block($, s) {
  const $s = $(s);
  const title = t($s.children("h2"));
  const sub = t($s.children(".sec-sub")) || undefined;
  const id = $s.attr("id");
  if ($s.hasClass("hero")) {
    const marquee = $s.find(".marquee span").map((_, x) => t($(x))).get();
    const typed = $s.find("#typed");
    return {
      type: "hero",
      badge: t($s.find(".badge")),
      title: t($s.find("h1")),
      lead: h($, $s.find(".lead")),
      ctas: $s.find(".cta-row a").map((_, a) => link($, a)).get(),
      points: $s.find(".hero-points li").map((_, x) => t($(x))).get(),
      code: typed.attr("data-text") || undefined,
      marquee: marquee.slice(0, Math.ceil(marquee.length / 2)),
    };
  }
  if ($s.find(".highlights").length)
    return {
      type: "highlights",
      items: $s.find(".highlights > div").map((_, d) => ({ value: t($(d).find("b")), label: t($(d).find("span")) })).get(),
    };
  if ($s.hasClass("about"))
    return {
      type: "about",
      title: t($s.find("h2")),
      paragraphs: $s.find("p").map((_, p) => h($, $(p))).get(),
      cta: $s.find("a.btn").map((_, a) => link($, a)).get()[0],
      checks: $s.find(".checks li").map((_, x) => t($(x))).get(),
    };
  if ($s.find(".modules").length)
    return {
      type: "modules",
      id,
      title,
      sub,
      modules: $s
        .find(".mod")
        .map((_, m) => ({ number: t($(m).children("span")), title: t($(m).find("h3")), text: t($(m).find("p")) }))
        .get(),
      ctas: $s.find(".cta-row a").map((_, a) => link($, a)).get(),
    };
  if ($s.find(".fix-box").length) {
    const b = $s.find(".fix-box");
    return {
      type: "offer",
      title: t(b.find("h2")),
      text: t(b.find("p").first()),
      chips: b.find(".chip").map((_, x) => t($(x))).get(),
      ctas: b.find(".cta-row a").map((_, a) => link($, a)).get(),
    };
  }
  if ($s.find(".timeline").length)
    return {
      type: "timeline",
      title,
      items: $s
        .find(".timeline li")
        .map((_, li) => ({ number: t($(li).children("b")), title: t($(li).find("h3")), text: t($(li).find("p")) }))
        .get(),
    };
  if ($s.find(".compare").length)
    return {
      type: "compare",
      title,
      head: $s.find("thead th").map((_, x) => t($(x))).get(),
      rows: $s.find("tbody tr").map((_, tr) => [$(tr).find("td").map((_, x) => t($(x))).get()]).get(),
    };
  if ($s.hasClass("faq"))
    return {
      type: "faq",
      title,
      items: $s.find("details").map((_, d) => ({ q: t($(d).find("summary")), a: t($(d).find("p")) })).get(),
    };
  if ($s.hasClass("cta-band"))
    return { type: "ctaBand", title, text: t($s.children("p")), ctas: $s.find(".cta-row a").map((_, a) => link($, a)).get() };
  if ($s.hasClass("contact")) {
    const sel = $s.find("form label").filter((_, l) => $(l).find("select").length);
    return {
      type: "contact",
      id,
      title: t($s.find("h2")),
      text: t($s.find("h2").next("p")),
      counters: $s.find(".counters div").map((_, d) => ({ value: t($(d).find("b")), label: t($(d).find("span")) })).get(),
      fields: $s
        .find("form label")
        .filter((_, l) => !$(l).find("select").length)
        .map((_, l) => own($, $(l), "input,select"))
        .get(),
      selects: sel
        .map((_, l) => [{ label: own($, $(l), "select"), options: $(l).find("option").map((_, o) => t($(o))).get() }])
        .get(),
      submit: t($s.find("form button")),
    };
  }
  if ($s.find(".branch").length)
    return {
      type: "branch",
      id,
      title,
      rows: $s
        .find(".bi-row")
        .map((_, r) => ({ icon: ico($, $(r)), title: t($(r).find("h3")), text: h($, $(r).find("p")) }))
        .get(),
      ctas: $s.find(".cta-row a").map((_, a) => link($, a)).get(),
      map: $s.find("iframe").attr("src"),
    };
  if ($s.find(".counters").length)
    return {
      type: "counters",
      title,
      items: $s
        .find(".counters div")
        .map((_, d) => {
          const b = $(d).find("b");
          const suffix = own($, $(d), "b,span");
          return { value: (b.attr("data-count") || t(b)) + suffix, label: t($(d).find("span")) };
        })
        .get(),
    };
  if ($s.find(".grid2, .grid3, .grid4").length) {
    const cols = $s.find(".grid2").length ? 2 : $s.find(".grid4").length ? 4 : 3;
    return { type: "cards", title, sub, cols, cards: cards($, $s), note: t($s.find(".note")) || undefined };
  }
  if ($s.find(".checks").length) return { type: "checks", title, sub, items: $s.find(".checks li").map((_, x) => t($(x))).get() };
  if ($s.find(".chips").length) return { type: "chips", title, sub, chips: $s.find(".chip").map((_, x) => t($(x))).get() };
  return { type: "unknown", title, html: $s.html()?.replace(/\s+/g, " ").slice(0, 900) };
}

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".html"))) {
  const $ = load(path.join(DIR, file));
  const canonical = $('link[rel="canonical"]').attr("href");
  const slug = canonical.replace(/\/$/, "").split("/").pop();
  const ld = $('script[type="application/ld+json"]')
    .map((_, s) => JSON.parse($(s).html()))
    .get();
  const blocks = $("main > section").map((_, s) => block($, s)).get();
  const data = {
    slug,
    oldFile: `patiala-branch/${file}`,
    meta: { ...meta($), ogTitle: $('meta[property="og:title"]').attr("content"), ogDescription: $('meta[property="og:description"]').attr("content") },
    jsonLd: ld,
    blocks,
  };
  write(path.join(OUT, `${slug}.json`), data);
  console.log(slug.padEnd(36), blocks.map((b) => b.type).join(" "));
}
