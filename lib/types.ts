// Shapes of the JSON in /content. Strings ending in "Html" or documented as rich text may contain
// <strong>, <span>, <em>, <br> and <a> only (sanitised at extraction time).

export type Meta = {
  title: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  robots?: string;
  googleSiteVerification?: string;
};

export type Stat = { value: string; label: string };
export type TitleText = { title: string; text: string };
export type Header = { badge: string; title: string; subtitle: string };

export type CoursePage = {
  slug: string;
  section: "courses" | "languages";
  kind: string;
  sourceFile: string;
  meta: Meta;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    features: string[];
    ctas: string[];
    stats: Stat[];
    mediaText: string;
    cards: TitleText[];
  };
  problem?: Header & {
    problemTitle: string;
    problems: TitleText[];
    solutionTitle: string;
    solutions: TitleText[];
    stats: Stat[];
    cta?: { label: string; text: string };
  };
  highlights?: Header & { cards: (TitleText & { tag?: string })[]; stats: Stat[] };
  why?: Header & {
    cards: TitleText[];
    impact: { title: string; text: string; stats: Stat[]; ratingTitle?: string; ratingText?: string };
  };
  curriculum?: Header & {
    tabs: { name: string; modules: { number: string; title: string; subtitle?: string; topics: string[]; tag?: string }[] }[];
    cta?: { label: string; text: string };
  };
  benefits?: Benefits;
  group?: {
    badge: string;
    title: string;
    discountTitle: string;
    discountText: string;
    discountCta: string;
    skillsTitle?: string;
    skillsBadge?: string;
    skills?: { icon?: string; name: string; text: string }[];
    requestCta: string;
    requestText: string;
    footer: string;
  };
  faq?: FaqMaster;
  contact?: {
    badge: string;
    title: string;
    titleSub: string;
    paragraphs: string[];
    tags: string[];
    info: { icon?: string; title: string; lines: string[] }[];
    trust: string[];
    form: {
      title: string;
      text: string;
      courses: string[];
      consent: string;
      submit: string;
      secure: string;
      successTitle: string;
      successText: string;
    };
    location: { title: string; text: string; lines: string[] };
  };
  tagline: string;
};

export type Benefits = {
  badge: string;
  title: string;
  subtitle: string;
  cards: (TitleText & { icon?: string })[];
  steps: { badge: string; title: string; text: string; items: TitleText[]; trust: string };
  footer: string;
};

export type FaqMaster = {
  badge: string;
  title: string;
  items: { q: string; a: string }[];
  info: { title: string; tags: string[]; links: string[]; text?: string }[];
  help: string;
};

export type Cta = { label: string; href: string };

export type PatialaBlock =
  | { type: "hero"; badge: string; title: string; lead: string; ctas: Cta[]; points: string[]; code?: string; marquee: string[] }
  | { type: "highlights"; items: Stat[] }
  | { type: "about"; title: string; paragraphs: string[]; cta?: Cta; checks: string[] }
  | { type: "modules"; id?: string; title: string; sub?: string; modules: { number: string; title: string; text: string }[]; ctas: Cta[] }
  | { type: "offer"; title: string; text: string; chips: string[]; ctas: Cta[] }
  | { type: "timeline"; title: string; items: { number: string; title: string; text: string }[] }
  | { type: "compare"; title: string; head: string[]; rows: string[][] }
  | { type: "faq"; title: string; items: { q: string; a: string }[] }
  | { type: "ctaBand"; title: string; text: string; ctas: Cta[] }
  | {
      type: "contact";
      id?: string;
      title: string;
      text: string;
      counters: Stat[];
      fields: string[];
      selects: { label: string; options: string[] }[];
      submit: string;
    }
  | { type: "branch"; id?: string; title: string; rows: { icon?: string; title: string; text: string }[]; ctas: Cta[]; map?: string }
  | { type: "counters"; title: string; items: Stat[] }
  | {
      type: "cards";
      title: string;
      sub?: string;
      cols: number;
      cards: { icon?: string; label?: string; title: string; text: string; note?: string; tag?: string }[];
      note?: string;
    }
  | { type: "checks"; title: string; sub?: string; items: string[] }
  | { type: "chips"; title: string; sub?: string; chips: string[] };

export type PatialaPage = {
  slug: string;
  oldFile: string;
  meta: Meta;
  jsonLd: Record<string, unknown>[];
  blocks: PatialaBlock[];
};

export type ServicePage = {
  slug: string;
  sourceFile: string;
  meta: Meta;
  hero: { title: string; paragraphs: string[]; buttons: string[] };
  about: { title: string; paragraphs: string[]; points: string[]; cta?: string; video?: string };
  why: { title: string; text: string; cards: TitleText[] };
  services: { title: string; text: string; items: TitleText[] };
  process: { title: string; items: TitleText[] };
  results: { title: string; text?: string; items: Stat[] };
  faq: { title: string; items: { q: string; a: string }[] };
  final: { title: string; text: string; buttons: string[] };
};
