// Extracts the Chandigarh course + language pages (shared template) into content/courses/*.json
import fs from "fs";
import path from "path";
import { OLD, load, t, own, h, meta, fa, stats, write } from "./lib.mjs";

const OUT = path.resolve("content/courses");
const groups = [
  ["courses", "course"],
  ["languages", "language"],
];

function header($, $s) {
  const $h = $s.find(".section-header").first();
  return {
    badge: t($h.find(".section-badge")),
    title: h($, $h.find(".section-title")),
    subtitle: h($, $h.find(".section-subtitle")),
  };
}

function cta($, $s) {
  const $c = $s.children(".section-cta").last();
  if (!$c.length) return undefined;
  return { label: t($c.find("a")), text: t($c.find(".cta-subtext")) };
}

function extract($) {
  const hero = $("section.hero").first();
  const prob = $("section.problem-solution").first();
  const hi = $("section.course-highlights").first();
  const why = $("section.why-choose-us").first();
  const cur = $("section.course-curriculum").first();
  const ben = $("section.rankup-benefits-section").first();
  const grp = $("section.gsap-section").first();
  const faq = $("section.faq-master-section").first();
  const con = $("section.contact-seo-section").first();

  const tabNames = cur.find(".tab-btn").map((_, b) => t($(b))).get();
  const tabs = cur
    .find(".curriculum-grid")
    .map((i, g) => ({
      name: tabNames[i] || `Part ${i + 1}`,
      modules: $(g)
        .find(".module-card")
        .map((_, m) => ({
          number: t($(m).find(".module-number")),
          title: t($(m).find(".module-title")),
          subtitle: t($(m).find(".module-subtitle, .module-duration")) || undefined,
          topics: $(m).find(".module-topics li").map((_, li) => t($(li))).get(),
          tag: t($(m).find(".module-tag")) || undefined,
        }))
        .get(),
    }))
    .get();

  const impact = why.find(".stats-card").first();
  const impactExtra = impact.children("div").not(".stats-grid").last().find("p");

  const steps = ben.find(".steps-container").first();

  return {
    hero: {
      badge: t(hero.find(".hero-badge")),
      title: t(hero.find(".hero-title")),
      subtitle: h($, hero.find(".hero-subtitle")),
      features: hero.find(".feature-item .feature-text").map((_, e) => t($(e))).get(),
      ctas: hero.find(".hero-cta-group a").map((_, e) => t($(e))).get(),
      stats: stats($, hero, ".hero-stats .stat-item", ".stat-number", ".stat-label"),
      mediaText: t(hero.find(".media-text")),
      cards: hero
        .find(".floating-card")
        .map((_, c) => ({ title: t($(c).find("h4")), text: t($(c).find("p")) }))
        .get(),
    },
    problem: prob.length
      ? {
          ...header($, prob),
          problemTitle: t(prob.find(".problem-side .side-title")),
          problems: prob
            .find(".problem-side li")
            .map((_, li) => ({ title: t($(li).find("h4")), text: t($(li).find("p")) }))
            .get(),
          solutionTitle: t(prob.find(".solution-side .side-title")),
          solutions: prob
            .find(".solution-side li")
            .map((_, li) => ({ title: t($(li).find("h4")), text: t($(li).find("p")) }))
            .get(),
          stats: stats($, prob, ".stats-banner .banner-stat", ".banner-number", ".banner-label"),
          cta: cta($, prob),
        }
      : undefined,
    highlights: hi.length
      ? {
          ...header($, hi),
          cards: hi
            .find(".highlight-card")
            .map((_, c) => ({
              title: t($(c).find("h3")),
              text: t($(c).find("p")),
              tag: t($(c).find(".highlight-tag")) || undefined,
            }))
            .get(),
          stats: stats($, hi, ".stats-banner .banner-stat", ".banner-number", ".banner-label"),
        }
      : undefined,
    why: why.length
      ? {
          ...header($, why),
          cards: why
            .find(".why-us-card")
            .map((_, c) => ({ title: t($(c).find("h3")), text: t($(c).find("p")) }))
            .get(),
          impact: {
            title: t(impact.children("h3")),
            text: t(impact.children("p")),
            stats: stats($, impact, ".stat-box", ".number", ".label"),
            ratingTitle: t(impactExtra.eq(0)) || undefined,
            ratingText: t(impactExtra.eq(1)) || undefined,
          },
        }
      : undefined,
    curriculum: cur.length ? { ...header($, cur), tabs, cta: cta($, cur) } : undefined,
    benefits: ben.length
      ? {
          badge: t(ben.children(".section-badge")),
          title: h($, ben.children(".section-title")),
          subtitle: h($, ben.children(".section-sub")),
          cards: ben
            .find(".benefit-card")
            .map((_, c) => ({ icon: fa($(c)), title: t($(c).find("h4")), text: t($(c).find("p")) }))
            .get(),
          steps: {
            badge: t(steps.find(".steps-header .section-badge")),
            title: t(steps.find(".steps-header h2")),
            text: h($, steps.find(".steps-header p")),
            items: steps
              .find(".step-item")
              .map((_, s) => ({ title: t($(s).find("h3")), text: t($(s).find("p")) }))
              .get(),
            trust: h($, steps.children("div").not(".steps-header,.steps-grid").last()),
          },
          footer: h($, ben.find(".rankup-footer")),
        }
      : undefined,
    group: grp.length
      ? {
          badge: t(grp.children(".neon-badge").first()),
          title: h($, grp.children(".section-title")),
          discountTitle: t(grp.find(".discount-hero h2")),
          discountText: h($, grp.find(".discount-text")),
          discountCta: t(grp.find(".discount-btn")),
          skillsTitle: t(grp.find(".skills-header h3")),
          skillsBadge: t(grp.find(".skills-header .neon-badge")),
          skills: grp
            .find(".skill-item")
            .map((_, s) => ({
              icon: fa($(s)),
              name: own($, $(s).find(".skill-name")),
              text: t($(s).find(".skill-name span")),
            }))
            .get(),
          requestCta: t(grp.find(".request-batch a")),
          requestText: t(grp.find(".request-batch p")),
          footer: h($, grp.find(".footer-credit")),
        }
      : undefined,
    faq: faq.length
      ? {
          badge: t(faq.children(".neon-badge").first()),
          title: h($, faq.children(".section-title")),
          items: faq
            .find(".faq-item")
            .map((_, f) => ({ q: own($, $(f).find(".faq-question"), "i"), a: t($(f).find(".faq-answer")) }))
            .get(),
          info: faq
            .find(".info-card")
            .map((_, c) => ({
              title: t($(c).find("h3")),
              tags: $(c).find(".tag").map((_, x) => t($(x))).get(),
              links: $(c).find(".tutorial-link").map((_, x) => t($(x))).get(),
              text: t($(c).children("p")) || undefined,
            }))
            .get(),
          help: t(faq.find("#moreHelpBtn")),
        }
      : undefined,
    contact: con.length
      ? {
          badge: t(con.find(".contact-seo-content .section-badge")),
          title: own($, con.find(".contact-title"), ".contact-title-sub"),
          titleSub: t(con.find(".contact-title-sub")),
          paragraphs: con.find(".contact-description").map((_, p) => h($, $(p))).get(),
          tags: con.find(".seo-tag").map((_, x) => t($(x))).get(),
          info: con
            .find(".contact-info-card")
            .map((_, c) => ({
              icon: fa($(c)),
              title: t($(c).find("h4")),
              lines: $(c).find(".contact-info-text p").map((_, p) => t($(p))).get(),
            }))
            .get(),
          trust: con.find(".trust-item span").map((_, x) => t($(x))).get(),
          form: {
            title: t(con.find(".form-header h3")),
            text: t(con.find(".form-header p")),
            courses: con.find("select option").map((_, o) => t($(o))).get().slice(1),
            consent: t(con.find(".form-checkbox label")),
            submit: t(con.find(".form-submit-btn")),
            secure: t(con.find(".form-footer-text")),
            successTitle: t(con.find(".form-success-message h3")),
            successText: t(con.find(".form-success-message p")),
          },
          location: {
            title: t(con.find(".location-header h3")),
            text: t(con.find(".location-header p")),
            lines: con.find(".location-address span").map((_, x) => t($(x))).get(),
          },
        }
      : undefined,
    tagline: t($(".demo-spacer h2")),
  };
}

const index = [];
for (const [dir, kind] of groups) {
  for (const file of fs.readdirSync(path.join(OLD, dir)).filter((f) => f.endsWith(".html"))) {
    const $ = load(path.join(OLD, dir, file));
    const slug = file.replace(/\.html$/, "").toLowerCase();
    const data = { slug, section: dir, kind, sourceFile: `${dir}/${file}`, meta: meta($), ...extract($) };
    write(path.join(OUT, `${dir}--${slug}.json`), data);
    const c = (x) => (Array.isArray(x) ? x.length : x ? 1 : 0);
    index.push(
      `${dir}/${slug}: hero.f=${c(data.hero.features)} prob=${c(data.problem?.problems)}/${c(data.problem?.solutions)} hi=${c(
        data.highlights?.cards,
      )} why=${c(data.why?.cards)} tabs=${data.curriculum?.tabs.map((x) => x.modules.length).join("+")} ben=${c(
        data.benefits?.cards,
      )} steps=${c(data.benefits?.steps.items)} skills=${c(data.group?.skills)} faq=${c(data.faq?.items)} info=${c(
        data.contact?.info,
      )}`,
    );
  }
}
console.log(index.join("\n"));
