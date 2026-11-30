// Extracts the one-off pages (home, about, services) and shared components into content/*.json
import path from "path";
import { OLD, load, t, own, h, meta, fa, write } from "./lib.mjs";

const OUT = path.resolve("content");
const P = (f) => path.join(OLD, f);
const list = ($, $s, sel, fn) => $s.find(sel).map((i, e) => fn($(e), i)).get();

/* ---------- Shared course-template sections (also used on the home page) ---------- */
function benefits($, ben) {
  const steps = ben.find(".steps-container").first();
  return {
    badge: t(ben.children(".section-badge")),
    title: h($, ben.children(".section-title")),
    subtitle: h($, ben.children(".section-sub")),
    cards: list($, ben, ".benefit-card", (c) => ({ icon: fa(c), title: t(c.find("h4")), text: t(c.find("p")) })),
    steps: {
      badge: t(steps.find(".steps-header .section-badge")),
      title: t(steps.find(".steps-header h2")),
      text: h($, steps.find(".steps-header p")),
      items: list($, steps, ".step-item", (s) => ({ title: t(s.find("h3")), text: t(s.find("p")) })),
      trust: h($, steps.children("div").not(".steps-header,.steps-grid").last()),
    },
    footer: h($, ben.find(".rankup-footer")),
  };
}
function faqMaster($, faq) {
  return {
    badge: t(faq.children(".neon-badge").first()),
    title: h($, faq.children(".section-title")),
    items: list($, faq, ".faq-item", (f) => ({ q: own($, f.find(".faq-question"), "i"), a: h($, f.find(".faq-answer")) })),
    info: list($, faq, ".info-card", (c) => ({
      title: t(c.find("h3")),
      tags: list($, c, ".tag", (x) => t(x)),
      links: list($, c, ".tutorial-link", (x) => t(x)),
      text: t(c.children("p")) || undefined,
    })),
    help: t(faq.find("#moreHelpBtn")),
  };
}

/* ---------- Home ---------- */
{
  const $ = load(P("index.html"));
  const hero = $("section.nxgt-hero");
  const sc = $(".section-container").first();
  const headers = sc.children(".section-header");
  const grids = sc.children(".cards-grid");
  const cardGroup = (i) => ({
    title: h($, headers.eq(i).find("h2")),
    text: t(headers.eq(i).find("p")),
    cards: list($, grids.eq(i), ".card", (c) => ({
      icon: fa(c.find(".icon-wrapper")),
      title: t(c.find(".card-title")),
      subtitle: t(c.find(".card-subtitle")) || undefined,
      text: t(c.find(".card-description")) || undefined,
      items: list($, c, ".skill-list li", (x) => t(x)),
      link: t(c.find(".tech-link")) || undefined,
    })),
  });
  const banner = $("section.section .content-box");
  const neon = $("section.neon-section");
  const grp = $("section.gsap-section").first();
  const con = $("section.launch-contact");
  write(path.join(OUT, "home.json"), {
    meta: { ...meta($), googleSiteVerification: $('meta[name="google-site-verification"]').attr("content") },
    hero: {
      badge: t(hero.find(".hero-badge")),
      title: h($, hero.find("h1")),
      text: t(hero.find(".nxgt-subhead")),
      features: list($, hero, ".nxgt-feature-card span", (x) => t(x)),
    },
    whatWeDo: cardGroup(0),
    skills: cardGroup(1),
    technologies: { ...cardGroup(2), footer: t(sc.children("div").last()) },
    banner: {
      title: h($, banner.find("h1")),
      text: t(banner.find(".left p")),
      cta: t(banner.find(".btn a")),
      icons: list($, banner, ".icon-box", (x) => fa(x)),
    },
    whyLearn: {
      title: h($, neon.find(".section-header h1")),
      subtitle: t(neon.find(".section-header h2")),
      text: t(neon.find(".subhead")),
      cards: list($, neon, ".feature-card", (c) => ({
        icon: fa(c.find(".card-icon")),
        title: h($, c.find("h3")),
        text: t(c.find("p")),
        tag: t(c.find(".card-tag")),
      })),
      cta: {
        title: t(neon.find(".cta-block h2")),
        text: t(neon.find(".cta-block p")),
        button: t(neon.find(".cta-button")),
        note: t(neon.find(".small-note")),
      },
      footer: t(neon.children("footer")),
    },
    benefits: benefits($, $("section.rankup-benefits-section").first()),
    group: {
      badge: t(grp.children(".neon-badge")),
      title: h($, grp.children(".section-title")),
      discountTitle: t(grp.find(".discount-hero h2")),
      discountText: h($, grp.find(".discount-text")),
      discountCta: t(grp.find(".discount-btn")),
      requestCta: t(grp.find(".request-batch a")),
      requestText: t(grp.find(".request-batch p")),
      footer: h($, grp.children("div").last()),
    },
    galleryTitle: { badge: t($(".gallery-header .neon-badge")), title: h($, $(".gallery-header .section-title")), button: t($("#fullGalleryBtn")) },
    faq: faqMaster($, $("section.faq-master-section")),
    contact: {
      title: h($, con.find(".launch-title")),
      text: t(con.find(".launch-sub")),
      stats: list($, con, ".launch-stats > div", (d) => ({ value: t(d.find("h3")), label: t(d.find("span")) })),
      fields: list($, con, ".input-group label", (x) => t(x)),
      submit: t(con.find(".launch-btn")),
    },
  });
}

/* ---------- About ---------- */
{
  const $ = load(P("about.html"));
  const secHead = ($s) => ({ label: t($s.find(".sec-label").first()), title: h($, $s.find(".sec-title").first()) });
  const secs = $("section.sec");
  const values = secs.eq(1);
  const founder = $("#founder");
  const team = $("#team");
  const courses = $("#courses");
  const reviews = secs.last();
  const cta = $("#cta");
  const marquee = list($, $(".marquee-track"), ".marquee-item", (x) => t(x));
  write(path.join(OUT, "about.json"), {
    meta: meta($),
    hero: {
      eyebrow: t($(".hero-eyebrow")),
      line1: t($(".hero h1 .line-normal")),
      line2: t($(".hero h1 .line-stroke")),
      text: t($(".hero-sub")),
      marquee: marquee.slice(0, marquee.length / 2),
      stats: [
        { value: "1500+", label: "Students Trained" },
        { value: "90%", label: "Placement Rate" },
        { value: "50+", label: "Businesses Served" },
        { value: "30+", label: "Hiring Partners" },
      ],
    },
    mission: {
      ...secHead(secs.eq(0)),
      cards: list($, secs.eq(0), ".mv-card", (c) => ({
        title: t(c.find("h3")),
        paragraphs: list($, c, "p", (p) => h($, p)),
      })),
    },
    values: {
      ...secHead(values),
      items: list($, values, ".val-card", (c) => ({ number: t(c.find(".val-num")), title: t(c.find("h4")), text: t(c.find("p")) })),
    },
    founder: {
      heading: secHead(founder),
      initials: t(founder.find(".avatar-initials")),
      role: t(founder.find(".avatar-role")),
      badge: t(founder.find(".owner-badge")),
      label: t(founder.find(".owner-info").prev(".sec-label")) || t(founder.find(".reveal .sec-label").last()),
      name: t(founder.find(".owner-info h3")),
      title: t(founder.find(".owner-title")),
      bio: list($, founder, ".owner-bio", (p) => h($, p)),
      quote: t(founder.find(".quote-text")),
      quoteSource: t(founder.find(".quote-src")),
      tags: list($, founder, ".owner-tags .tag", (x) => t(x)),
    },
    team: {
      ...secHead(team),
      members: list($, team, ".team-card", (c) => ({
        initials: t(c.find(".team-avatar")),
        name: t(c.find(".team-name")),
        role: t(c.find(".team-role")),
        bio: t(c.find(".team-bio")),
      })),
    },
    courses: {
      ...secHead(courses),
      text: t(courses.find(".sec-title").next("p")) || undefined,
      items: list($, courses, ".course-card", (c) => ({
        duration: t(c.find(".course-dur")),
        number: t(c.find(".course-num")),
        title: t(c.find("h4")),
        text: t(c.find("p")),
        tags: list($, c, ".c-tag", (x) => t(x)),
      })),
      why: list($, courses, ".why-item", (c) => ({ title: t(c.find("h5")), text: t(c.find("p")) })),
    },
    reviews: {
      ...secHead(reviews),
      items: list($, reviews, ".review-card", (c) => ({
        stars: t(c.find(".review-stars")),
        text: t(c.find(".review-text")),
        author: t(c.find(".review-author").find("strong, .ra-name, div").first()) || t(c.find(".review-author")),
        tag: t(c.find(".review-tag")),
      })),
    },
    cta: {
      label: t(cta.find(".sec-label")),
      title: h($, cta.find(".cta-title")),
      text: t(cta.find(".cta-sub")),
      buttons: list($, cta, ".cta-btns a", (a) => ({ label: t(a), href: a.attr("href") })),
      info: list($, cta, ".cta-i", (x) => t(x)),
    },
  });
}

/* ---------- Services ---------- */
for (const [file, slug] of [
  ["services/Best-Web-Development-Company-in-Chandigarh.html", "best-web-development-company-in-chandigarh"],
  ["services/Best-Digital-Marketing-Company-in-Chandigarh.html", "best-digital-marketing-company-in-chandigarh"],
]) {
  const $ = load(P(file));
  const s = (c) => $(`section.${c}`).first();
  const hero = s("hero");
  const about = s("about-seo");
  const why = s("why-us");
  const services = s("services");
  const proc = s("process");
  const st = s("stats");
  const faq = s("faq");
  const fin = s("final-cta");
  write(path.join(OUT, "services", `${slug}.json`), {
    slug,
    sourceFile: file,
    meta: meta($),
    hero: {
      title: h($, hero.find("h1")),
      paragraphs: list($, hero, ".hero-content > p", (p) => h($, p)),
      buttons: list($, hero, ".btn-group > *", (b) => t(b)),
    },
    about: {
      title: h($, about.find("h2")),
      paragraphs: list($, about, ".about-left > p", (p) => h($, p)),
      points: list($, about, ".about-points li", (x) => t(x)),
      cta: t(about.find(".about-left a, .about-left button").last()) || undefined,
      video: about.find("video source, video").attr("src") || about.find("iframe").attr("src") || undefined,
    },
    why: {
      title: h($, why.find("h2")),
      text: t(why.find(".why-subtext")),
      cards: list($, why, ".why-card", (c) => ({ title: t(c.find("h3")), text: t(c.find("p")) })),
    },
    services: {
      title: h($, services.find("h2")),
      text: t(services.find(".services-left p")),
      items: list($, services, ".service-item", (c) => ({ title: t(c.find("h3")), text: t(c.find("p")) })),
    },
    process: {
      title: h($, proc.find("h2")),
      items: list($, proc, ".timeline-item", (c) => ({ title: t(c.find("h3")), text: t(c.find("p")) })),
    },
    results: {
      title: h($, st.find("h2")),
      text: t(st.find(".stats-container > p")) || undefined,
      items: list($, st, ".stat-box", (c) => ({ value: t(c.find("h3")), label: t(c.find("p")) })),
    },
    faq: {
      title: h($, faq.find("h2")),
      items: list($, faq, ".faq-row", (r) => ({ q: own($, r.find(".faq-question"), ".faq-toggle"), a: t(r.find(".faq-answer")) })),
    },
    final: { title: t(fin.find("h2")), text: t(fin.find("p")), buttons: list($, fin, "a, button", (b) => t(b)) },
  });
}

/* ---------- Shared components ---------- */
{
  const $ = load(P("components/ourwork.html"));
  write(path.join(OUT, "our-work.json"), {
    title: t($("h2").first()),
    text: t($(".section-header p, h2 + p").first()),
    stats: list($, $.root(), ".panel.stat", (d) => ({ value: t(d.find("h3")), label: t(d.find("span")) })),
    projects: list($, $.root(), ".panel.project", (p) => ({
      link: p.attr("data-link") || undefined,
      badge: t(p.find(".badge")),
      title: t(p.find("h4")),
      service: t(p.find(".desc")),
      text: t(p.find(".desc-long")),
      image: p.find("img").attr("src")?.replace("../images/", "/images/"),
    })),
    tools: ["html", "css", "java", "react", "node", "git", "figma", "ai"],
  });
}
{
  const $ = load(P("components/testimonials.html"));
  write(path.join(OUT, "testimonials.json"), {
    badge: t($(".section-badge").first()),
    title: h($, $(".testimonials-title").first()),
    text: t($(".testimonials-subtitle").first()),
    featured: list($, $.root(), ".featured-slide", (c) => ({
      initials: t(c.find(".featured-avatar")),
      name: t(c.find(".featured-author-info strong")),
      role: t(c.find(".featured-author-info span")),
      text: t(c.find(".featured-slide-text")).replace(/^"|"$/g, ""),
    })),
    items: list($, $.root(), ".testi-card", (c) => ({
      initials: t(c.find(".testi-avatar")),
      name: t(c.find(".testi-author-info strong")),
      role: t(c.find(".testi-author-info span")),
      text: t(c.find(".testi-text")),
      course: t(c.find(".testi-tag")) || undefined,
    })),
    stats: list($, $.root(), ".ts-num", (n) => ({
      value: (n.attr("data-count") || t(n)) + (n.attr("data-suffix") || ""),
      label: t(n.next(".ts-label")),
    })),
  });
}
{
  const $ = load(P("components/gallery.html"));
  write(path.join(OUT, "gallery.json"), {
    images: list($, $.root(), ".gallery-item img", (i) => ({ src: i.attr("src").replace("../images/", "/images/"), alt: (i.attr("alt") || "").trim() })),
  });
}
console.log("done");
