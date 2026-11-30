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

console.log(log.length ? log.join("\n") : "fix-content: nothing to change");
