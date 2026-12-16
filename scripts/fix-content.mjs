// Corrections to copy-paste errors found in the old site's content. Runs after the extract scripts
// (npm run extract) so the fixes survive a re-import. Safe to run more than once.
import fs from "fs";
import path from "path";

const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const save = (f, d) => fs.writeFileSync(f, JSON.stringify(d, null, 2) + "\n");
const log = [];

// 1. The SEO course page's contact section was copied from the React page. Rewritten for SEO,
//    following the same pattern the other course pages use.
const SEO_CONTACT = {
  title: "SEO Course in Chandigarh",
  titleSub: "Start Your SEO Career Today",
  paragraphs: [
    "Looking for the <strong>Best SEO Course in Chandigarh</strong>? At <strong>Rank Up Digitaly</strong>, we provide practical SEO training focused on keyword research, On-Page SEO, Off-Page SEO, Technical SEO, Local SEO, SEO audits, and live website ranking projects.",
    "Join <strong>2000+ students</strong> learning search engine optimization through our practical SEO training program. Rank real websites, build ranking case studies, and prepare for SEO jobs and freelancing with expert mentorship.",
  ],
  tags: [
    "Best SEO Course in Chandigarh",
    "SEO Training Institute Chandigarh",
    "Technical SEO Training",
    "Local SEO Course Chandigarh",
    "On-Page & Off-Page SEO Course",
    "Digital Marketing & SEO Course",
  ],
  trust: ["Practical SEO Training", "Live Website Ranking Projects", "Technical & Local SEO", "2000+ Students Trained"],
  form: {
    title: "Get Free SEO Course Counseling",
    courses: ["SEO Course", "Advanced SEO Course", "Local SEO Course", "Digital Marketing Course"],
    consent: "I agree to receive calls/WhatsApp messages regarding my SEO course inquiry",
    successText: "Our SEO course advisor will contact you shortly.",
  },
  locationText: "Learn SEO and website ranking in a practical learning environment",
};

const coursesDir = path.resolve("content/courses");
for (const f of fs.readdirSync(coursesDir)) {
  const file = path.join(coursesDir, f);
  const d = read(file);
  const c = d.contact;
  if (!c) continue;

  if (d.slug === "seo-course-in-chandigarh" && /React/.test(c.title)) {
    Object.assign(c, {
      title: SEO_CONTACT.title,
      titleSub: SEO_CONTACT.titleSub,
      paragraphs: SEO_CONTACT.paragraphs,
      tags: SEO_CONTACT.tags,
      trust: SEO_CONTACT.trust,
    });
    Object.assign(c.form, SEO_CONTACT.form);
    c.location.text = SEO_CONTACT.locationText;
    log.push(`${d.slug}: contact section rewritten for SEO (was React)`);
  }

  for (const card of c.info) {
    // 2. "+91 98765 43210" is a placeholder number, not the institute's.
    const before = card.lines.length;
    card.lines = card.lines.filter((l) => !/98765\s*43210/.test(l));
    if (card.lines.length !== before) log.push(`${d.slug}: removed placeholder phone number`);
    // 3. "SCO 85-86, Sector 34-A" contradicts the address used everywhere else (SCO 78, Sohana).
    if (card.lines.some((l) => /SCO 85-86/.test(l))) {
      card.lines = ["SCO 78, near Sohana Gurudwara", "Mohali-Chandigarh"];
      log.push(`${d.slug}: address corrected to SCO 78, Sohana`);
    }
  }
  save(file, d);
}

// 4. Patiala pages: "[Branch Address]" placeholder in the visible address and in the structured data.
const patialaDir = path.resolve("content/patiala");
for (const f of fs.readdirSync(patialaDir)) {
  const file = path.join(patialaDir, f);
  let raw = fs.readFileSync(file, "utf8");
  if (!raw.includes("[Branch Address]")) continue;
  raw = raw.replace("Rank Up Digitaly, [Branch Address], Patiala", "Rank Up Digitaly, Patiala").replace(/"streetAddress":\s*"\[Branch Address\]",\s*/g, "");
  fs.writeFileSync(file, raw);
  log.push(`${f.replace(".json", "")}: removed [Branch Address] placeholder`);
}

// 5. Email Marketing and WordPress are not taught. (Using email, e.g. Gmail in the computer courses, is.)
const NOT_TAUGHT = /word\s?press|e-?mail marketing|yoast|rank math|mailchimp|klaviyo|email automation/i;
const REWRITES = [
  // Digital marketing
  ["social media, email marketing, analytics", "social media, analytics"],
  ["Social Media Marketing, Email Marketing, and advanced", "Social Media Marketing, and advanced"],
  ["Content Marketing, Email Marketing, YouTube", "Content Marketing, YouTube"],
  ["WordPress, headless CMS", "Headless CMS"],
  ["Website Creation with WordPress", "Website & Landing Page Setup"],
  ["Domain, hosting, WordPress setup and a landing page", "Domain, hosting and a landing page"],
  ["Email & WhatsApp Marketing", "WhatsApp Marketing"],
  ["Email automation, WhatsApp Business API", "WhatsApp Business API"],
  ["HubSpot Content & Email", "HubSpot Content Marketing"],
  ["certifications in inbound, content and email marketing", "certifications in inbound and content marketing"],
  // SEO
  ["Domains, hosting, WordPress setup and site structure", "Domains, hosting and site structure"],
  // Web designing
  ["Tailwind & WordPress with live", "& Tailwind with live"],
  ["HTML, CSS, & Tailwind", "HTML, CSS & Tailwind"],
  [", WordPress course in Patiala", ""],
  ["UI design, WordPress and a portfolio", "UI design and a portfolio"],
  ["HTML, CSS, Tailwind, WordPress and AI design tools", "HTML, CSS, Tailwind and AI design tools"],
  ["build with HTML, CSS and WordPress", "build with HTML, CSS and Tailwind"],
  ["websites with HTML, CSS and WordPress", "websites with HTML, CSS and Tailwind"],
  ["HTML, CSS, Tailwind and WordPress to build", "HTML, CSS and Tailwind to build"],
  ["WordPress Business Website", "Business Website"],
  // About page badge lists every branch, not only the Mohali address.
  ["SCO 78, Mohali, Punjab", "Mohali · Patiala · Kharar, Punjab"],
  // The institute is closed on Sunday.
  ["Sunday: 10:00 AM - 4:00 PM", "Sunday: Closed"],
  // Home
  ["MySQL, WordPress, and modern frameworks", "MySQL, and modern frameworks"],
  // Reviews: the students' own words are only shortened ("…"), never reworded.
  ["HTML, CSS, JavaScript, and even WordPress. Within", "HTML, CSS, JavaScript… Within"],
  ["Meta Ads, email marketing, and content strategy", "Meta Ads… and content strategy"],
];
const rewrite = (v) => {
  if (typeof v === "string") return REWRITES.reduce((s, [a, b]) => s.replaceAll(a, b), v);
  // List entries that are only about a removed topic are dropped whole.
  if (Array.isArray(v)) return v.map(rewrite).filter((x) => !NOT_TAUGHT.test(typeof x === "string" ? x : (x?.title ?? "")));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rewrite(x)]));
  return v;
};
for (const file of ["content/about.json", "content/home.json", "content/testimonials.json", ...["courses", "services", "patiala"].flatMap((d) => fs.readdirSync(`content/${d}`).map((f) => `content/${d}/${f}`))]) {
  const before = fs.readFileSync(file, "utf8");
  const d = rewrite(JSON.parse(before));
  if (file.endsWith("home.json")) d.banner.icons = [...new Set(d.banner.icons.concat("nextjs"))]; // keeps the 4x4 logo grid full
  if (d.slug === "best-digital-marketing-course-in-chandigarh")
    for (const t of d.curriculum.tabs) for (const m of t.modules) if (m.title === "Email & WhatsApp") m.title = "WhatsApp Marketing";
  if (d.slug === "digital-marketing-course-in-patiala") d.blocks[0].marquee = d.blocks[0].marquee.map((m) => (m === "Email & WhatsApp" ? "WhatsApp Marketing" : m));
  // Module numbers and the headline counts must match what is still listed.
  for (const b of d.blocks ?? []) {
    if (b.type !== "modules") continue;
    b.modules.forEach((m, i) => (m.number = String(i + 1).padStart(2, "0")));
    const stat = d.blocks.find((x) => x.type === "highlights")?.items.find((i) => i.label === "Modules");
    if (stat && parseInt(stat.value) > b.modules.length) stat.value = String(b.modules.length);
  }
  if (d.slug === "seo-course-in-patiala") d.blocks.find((b) => b.type === "highlights").items.find((i) => i.label === "SEO Tools").value = String(d.blocks.find((b) => b.type === "chips").chips.length);
  const after = JSON.stringify(d, null, 2) + "\n";
  if (after === before) continue;
  fs.writeFileSync(file, after);
  log.push(`${file}: removed Email Marketing / WordPress`);
}

// 6. Second phone number in the contact details of the course and branch pages.
for (const file of [...["courses", "patiala"].flatMap((d) => fs.readdirSync(`content/${d}`).map((f) => `content/${d}/${f}`))]) {
  const before = fs.readFileSync(file, "utf8");
  if (before.includes("9653675538") || before.includes("96536 75538")) continue;
  const d = JSON.parse(before);
  for (const c of d.contact?.info ?? []) if (c.lines.includes("+91 62846 86544")) c.lines.push("+91 96536 75538");
  for (const b of d.blocks ?? [])
    for (const r of b.rows ?? [])
      if (r.text === '<a href="tel:+916284686544">+91 62846-86544</a>') r.text += '<br><a href="tel:+919653675538">+91 96536-75538</a>';
  const after = JSON.stringify(d, null, 2) + "\n";
  if (after !== before) {
    fs.writeFileSync(file, after);
    log.push(`${file}: added second phone number`);
  }
}

console.log(log.length ? log.join("\n") : "fix-content: nothing to change");
