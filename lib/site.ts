// Site-wide constants and navigation. URLs here are the live, indexed URLs — do not rename them.

export const SITE = {
  name: "Rank Up Digitaly",
  url: "https://rankupdigitaly.com",
  logo: "/images/rank-logo.png",
  phone: "+91 62846-86544",
  phoneHref: "tel:+916284686544",
  whatsapp: "916284686544",
  // Second number (calls). WhatsApp stays on the main number.
  phone2: "+91 96536-75538",
  phone2Href: "tel:+919653675538",
  email: "rankupdigitaly@gmail.com",
  address: {
    street: "SCO 78, near Sohana Gurudwara",
    locality: "Mohali",
    region: "Punjab",
    country: "IN",
  },
  social: {
    facebook: "https://www.facebook.com/rankupdigitaly",
    instagram: "https://instagram.com/rankupdigitaly",
    linkedin: "https://www.linkedin.com/in/rank-up-digitaly-3a35483ba/",
    youtube: "https://www.youtube.com/@RANKUPDIGITALY",
    x: "https://x.com/RankupDigitaly",
  },
} as const;

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export type NavLink = { label: string; href: string };

export const COURSES: NavLink[] = [
  { label: "Full Stack Web Development", href: "/courses/best-full-stack-web-development-course-in-chandigarh" },
  { label: "Digital Marketing", href: "/courses/best-digital-marketing-course-in-chandigarh" },
  { label: "Computer Course", href: "/courses/basic-computer-course-in-chandigarh" },
  { label: "AI Course", href: "/courses/best-ai-course-in-chandigarh" },
  { label: "Computer Diploma Course", href: "/courses/best-computer-diploma-course-in-chandigarh" },
  { label: "React Course", href: "/courses/best-react-course-in-chandigarh" },
  { label: "MEAN Stack Course", href: "/courses/best-mean-stack-course-in-chandigarh" },
  { label: "MERN Stack Course", href: "/courses/best-mern-stack-course-in-chandigarh" },
  { label: "Web Design", href: "/courses/web-designing-course-in-chandigarh" },
  { label: "UI UX Design", href: "/courses/ui-ux-design-course-in-chandigarh" },
  { label: "SEO Course", href: "/courses/seo-course-in-chandigarh" },
  { label: "Graphic Designing", href: "/courses/graphic-designing-course-in-chandigarh" },
];

export const LANGUAGES: NavLink[] = [
  { label: "PHP Course", href: "/languages/php-course-in-chandigarh" },
  { label: "SQL Course", href: "/languages/sql-course-in-chandigarh" },
  { label: "Python Course", href: "/languages/python-course-in-chandigarh" },
  { label: "Java Course", href: "/languages/java-course-in-chandigarh" },
  { label: "C++ Course", href: "/languages/c++-training-in-chandigarh" },
];

export const SERVICES: NavLink[] = [
  { label: "Web Development", href: "/services/best-web-development-company-in-chandigarh" },
  { label: "Digital Marketing", href: "/services/best-digital-marketing-company-in-chandigarh" },
];

/** Branch course pages live at root-level URLs: /<course>-in-<city>. */
export const PATIALA: NavLink[] = [
  { label: "Digital Marketing", href: "/digital-marketing-course-in-patiala" },
  { label: "Computer Course", href: "/computer-course-in-patiala" },
  { label: "AI Course", href: "/ai-course-in-patiala" },
  { label: "Computer Diploma Course", href: "/computer-diploma-course-in-patiala" },
  { label: "React Course", href: "/react-course-in-patiala" },
  { label: "MEAN Stack Course", href: "/mean-stack-course-in-patiala" },
  { label: "Web Design", href: "/web-designing-course-in-patiala" },
  { label: "UI UX Design", href: "/ui-ux-design-course-in-patiala" },
  { label: "SEO Course", href: "/seo-course-in-patiala" },
  { label: "Graphic Designing", href: "/graphic-designing-course-in-patiala" },
];

/** Same courses, same order, at the Kharar branch. */
export const KHARAR: NavLink[] = PATIALA.map((l) => ({ ...l, href: l.href.replace(/-patiala$/, "-kharar") }));

export type BranchKey = "patiala" | "kharar";
export type Branch = { key: BranchKey; city: string; hub: string; courses: NavLink[]; postalCode: string };

/** City branches with their own hub and course pages. Content lives in content/<key>/. */
export const BRANCHES: Branch[] = [
  { key: "patiala", city: "Patiala", hub: "/patiala-branch", courses: PATIALA, postalCode: "147001" },
  { key: "kharar", city: "Kharar", hub: "/kharar-branch", courses: KHARAR, postalCode: "140301" },
];

export const getBranch = (key: BranchKey): Branch => BRANCHES.find((b) => b.key === key)!;

/** The main institute. Its courses are the main course pages, so it is not in BRANCHES, which have their own copies. */
export const MOHALI = { city: "Mohali", hub: "/mohali-branch", courses: [...COURSES, ...LANGUAGES], postalCode: "140308" };

/** Links to every branch page: header top bar, footer and contact page. */
export const BRANCH_LINKS: NavLink[] = [MOHALI, ...BRANCHES].map((b) => ({ label: `${b.city} Branch`, href: b.hub }));

/** Columns of the "Branches" menu. Mohali leaves out the languages, which have their own menu beside it. */
export const BRANCH_MENU: { city: string; hub: string; courses: NavLink[] }[] = [{ ...MOHALI, courses: COURSES }, ...BRANCHES];

export const NAV_GROUPS: { label: string; links: NavLink[] }[] = [
  { label: "Services", links: SERVICES },
  { label: "Languages", links: LANGUAGES },
];

export const labelFor = (href: string) =>
  [...COURSES, ...LANGUAGES, ...SERVICES, ...PATIALA, ...KHARAR].find((l) => l.href === href)?.label;
