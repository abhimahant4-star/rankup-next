// Photos for the main cards. A card shows its photo only when public/photos/<id>.webp exists (checked at build
// time), so a missing file never produces a broken image. Files are made by scripts/photos.mjs.
import fs from "node:fs";
import path from "node:path";

/** Photo id -> alt text describing the picture. Order has no meaning. */
export const PHOTO_ALT = {
  "digital-marketing": "Planning a marketing campaign with notes, charts and a phone",
  computer: "Learning to use a laptop with a helping hand",
  ai: "3D letters AI on a blue digital background",
  diploma: "Documents, forms and a calculator on a desk",
  react: "React code and the React logo on a screen",
  "full-stack": "Laptop showing application code",
  "web-design": "Landing page design on a monitor and tablet beside code",
  "ui-ux": "Hand sketching app wireframes on paper",
  seo: "Website traffic dashboard on a laptop",
  "graphic-design": "Designer's desk with Adobe app icons on a tablet",
  "web-development": "Laptop with code on a clean white desk",
  training: "Person working on two screens",
  "google-ads": "Analytics dashboard with performance graphs",
  "social-media": "The words social media in colourful letters",
  "lead-generation": "Team discussing a plan at a whiteboard",
  ecommerce: "Customer paying a shopkeeper with a phone",
  redesign: "Team sketching page layouts with sticky notes",
  "branch-patiala": "Students smiling and studying together with laptops",
  "branch-kharar": "Friends working together at a laptop near bookshelves",
  "laptop-code": "Laptop with colourful code beside a plant",
  colours: "Colour palettes and logo drafts on a designer's desk",
  "dark-code": "Code on a laptop in a dark room",
  "tablet-wireframe": "Drawing wireframes on a tablet",
  "source-code": "Close-up of website source code",
  // Themed images drawn by scripts/card-art.mjs
  "art-marketing": "Campaign growth chart with Google Ads, Google Analytics, Meta and Instagram logos",
  "art-training": "Laptop with a graduation cap, a skills checklist and a certificate",
  "art-webdev": "Code editor, website and mobile view with React, HTML5 and Node.js logos",
  "art-kharar": "Illustration of the new Rank Up Digitaly Kharar branch with a Coming Soon banner",
  // Rank Up Digitaly's own photos
  "own-mentor": "Rank Up Digitaly trainer guiding two students",
  "own-guidance": "Student in a one-to-one session at Rank Up Digitaly",
  "own-counselling": "Counselling session with students at Rank Up Digitaly",
  "own-support": "Trainer talking with a student at Rank Up Digitaly",
  "own-certificate": "Student receiving a Rank Up Digitaly certificate",
  "own-batch": "Small batch of students learning on laptops at Rank Up Digitaly",
  "own-practice": "Students coding at computers at Rank Up Digitaly",
  "own-lab": "Students practising on computers at Rank Up Digitaly",
  "own-class": "Students working on laptops in class at Rank Up Digitaly",
  "own-students": "Students working on projects together at Rank Up Digitaly",
  "own-office": "Rank Up Digitaly office with the illuminated logo",
} as const;

export type PhotoId = keyof typeof PHOTO_ALT;

const DIR = path.join(process.cwd(), "public", "photos");
const available = new Set(fs.existsSync(DIR) ? fs.readdirSync(DIR) : []);

export const hasPhoto = (id?: PhotoId): id is PhotoId => !!id && available.has(`${id}.webp`);

// First match wins, so specific topics come before general ones.
const TOPICS: [RegExp, PhotoId][] = [
  [/e-?commerce/i, "ecommerce"],
  [/redesign/i, "redesign"],
  [/google ads|ppc/i, "google-ads"],
  [/social media/i, "social-media"],
  [/lead generation/i, "lead-generation"],
  [/ui[ /]*ux/i, "ui-ux"],
  [/graphic/i, "graphic-design"],
  [/\bseo\b|search engine/i, "seo"],
  [/digital marketing/i, "digital-marketing"],
  [/diploma/i, "diploma"],
  [/\bAI\b/, "ai"],
  [/react/i, "react"],
  [/mean|mern|full stack/i, "full-stack"],
  [/web design|frontend/i, "web-design"],
  [/website|web development/i, "web-development"],
  [/skills development|training/i, "training"],
  [/computer/i, "computer"],
];

/** Picks the photo for a course or service from its title. */
export const photoFor = (title: string): PhotoId | undefined => TOPICS.find(([re]) => re.test(title))?.[1];

const CODE: PhotoId[] = ["full-stack", "laptop-code", "dark-code", "source-code", "web-development", "web-design", "training"];
const DESIGN: PhotoId[] = ["graphic-design", "colours", "web-design", "tablet-wireframe", "ui-ux", "redesign", "social-media"];
const MARKETING: PhotoId[] = ["digital-marketing", "seo", "google-ads", "social-media", "lead-generation", "ecommerce", "redesign"];
const OFFICE: PhotoId[] = ["computer", "diploma", "own-lab", "training", "own-class"];
const PEOPLE: PhotoId[] = ["own-batch", "own-students", "branch-patiala", "own-class", "own-practice", "branch-kharar", "own-lab", "own-support", "own-mentor", "own-guidance", "own-counselling"];

// Card title -> photos that suit it, best first.
const CARD_RULES: [RegExp, PhotoId[]][] = [
  [/local (seo|business)/i, ["ecommerce"]],
  [/certificat|certified|diploma cert/i, ["own-certificate", "diploma"]],
  [/mentor|one-to-one|1-on-1|feedback|reviews|personal (attention|guidance)/i, ["own-guidance", "own-mentor", "own-support", "own-counselling"]],
  [/support|doubt|guidance/i, ["own-mentor", "own-support", "own-counselling", "own-guidance"]],
  [/placement|interview|career|\bjobs?\b|company/i, ["own-counselling", "own-support", "own-guidance", "lead-generation"]],
  [/trainer|expert|experienced/i, ["own-support", "own-mentor", "own-guidance"]],
  [/batch|trusted|top rated|students|community|spoken|degree|results/i, ["own-batch", "own-students", "branch-patiala", "branch-kharar"]],
  [/led (screen|smart)/i, ["training"]],
  [/freelanc|\bearn|agency|own business|e-?commerce|store|restaurant|cafe|delivery/i, ["ecommerce", "lead-generation", "digital-marketing"]],
  [/practical|practice|daily|sessions|hands-on/i, ["own-practice", "own-lab", "own-class", "own-students"]],
  [/curriculum|structured|updated|roadmap|workflow|coverage|case stud|innovation|trends/i, ["redesign", "lead-generation", "ui-ux", "digital-marketing"]],
  [/\bAI\b|chatbot|automation/, ["ai"]],
  [/audit|analytics|dashboard|report|ranking|prediction|sentiment|rating|growing|data/i, ["seo", "google-ads"]],
  [/\bseo\b|keyword|link building|conversion/i, ["seo", "google-ads", "digital-marketing"]],
  [/brand|identity/i, ["colours", "graphic-design", "social-media"]],
  [/social|campaign|marketing|ads\b/i, ["social-media", "digital-marketing", "google-ads"]],
  [/photoshop|illustrator|logo|print|packaging|brochure|poster|graphic|motion|animated|software/i, ["graphic-design", "colours", "tablet-wireframe", "redesign"]],
  [/figma|wirefram|\bui\b|\bux\b|design|app\b/i, ["ui-ux", "tablet-wireframe", "web-design", "redesign", "colours"]],
  [/react|component/i, ["react"]],
  [/website|landing|responsive|portfolio|blog|fast|mobile-first/i, ["web-design", "web-development", "redesign"]],
  [/typing|basics|computer|internet|email|online/i, ["computer", "own-lab", "training"]],
  [/office|tally|accounting|excel|presentation|resources/i, ["diploma", "computer", "training"]],
  [/cod(e|ing)|project|build|node|mongodb|api|database|stack|html|deploy|java|python|php|c\+\+|sql|programming|query|logic|github|typescript/i, CODE],
];

function pagePool(topic: string): PhotoId[] {
  if (/seo|marketing/i.test(topic)) return [...MARKETING, ...PEOPLE, "training", "web-development"];
  if (/graphic|ui[ /]*ux|web design/i.test(topic)) return [...DESIGN, ...PEOPLE, "web-development", "training"];
  if (/\bAI\b/.test(topic)) return ["ai", "training", "google-ads", "laptop-code", "dark-code", ...PEOPLE, "seo", "source-code"];
  if (/computer|diploma/i.test(topic)) return [...OFFICE, ...PEOPLE, "laptop-code"];
  if (/course|training|development|stack/i.test(topic)) return [...CODE, ...PEOPLE, "tablet-wireframe", "redesign"];
  return [...PEOPLE, ...MARKETING, ...CODE];
}

/**
 * Picks a photo for each card title in one section. Never repeats within the section; across the page it prefers
 * photos not used yet (`usedOnPage`) but would rather reuse a fitting photo than show an unrelated one.
 */
export function pickPhotos(titles: string[], topic: string, usedOnPage: (PhotoId | undefined)[] = []): (PhotoId | undefined)[] {
  const page = new Set(usedOnPage);
  const section = new Set<PhotoId>();
  const take = (list: PhotoId[]) => {
    const free = list.filter((p) => hasPhoto(p) && !section.has(p) && (p !== "react" || /react|mern/i.test(topic)));
    const id = free.find((p) => !page.has(p)) ?? free[0];
    if (id) section.add(id);
    return id;
  };
  // Cards whose title clearly matches choose first; the rest share the page's topic photos.
  const chosen = titles.map((t) => {
    for (const [re, list] of CARD_RULES) {
      const id = re.test(t) ? take(list) : undefined;
      if (id) return id;
    }
    return undefined;
  });
  return chosen.map((id) => id ?? take(pagePool(topic)));
}
