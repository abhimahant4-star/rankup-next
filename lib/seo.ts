import type { Metadata } from "next";
import { BRANCHES, SITE } from "./site";
import type { Meta } from "./types";
import SEO from "@/content/seo.json";

/**
 * Title and description for each page live in content/seo.json (titles up to 60 characters,
 * descriptions 120-160, so search results show them in full). Share images: scripts/og-images.mjs.
 */
const SEO_TEXT = SEO as unknown as Record<string, [string, string]>;
export const seoFor = (path: string) => {
  const entry = SEO_TEXT[path];
  return entry ? { title: entry[0], description: entry[1] } : undefined;
};
export const ogImage = (path: string) => `/og/${path === "/" ? "home" : path.slice(1).replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.jpg`;

// Closed on Sunday: a day left out of opening hours means closed.
export const HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" },
];

export const abs = (p: string) => (p === "/" ? `${SITE.url}/` : `${SITE.url}${p}`);

/** Page metadata built from the original page's <head>, with a canonical on the live (non-www) host. */
export function pageMetadata(meta: Meta, path: string, extra: Partial<Metadata> = {}): Metadata {
  const seo = seoFor(path);
  const title = seo?.title ?? meta.title;
  const description = seo?.description ?? meta.description;
  const image = seo ? { url: abs(ogImage(path)), width: 1200, height: 630, alt: title } : { url: abs(SITE.logo), alt: SITE.name };
  return {
    title: { absolute: title },
    description,
    keywords: meta.keywords,
    alternates: { canonical: abs(path) },
    robots: meta.robots ?? "index, follow, max-image-preview:large, max-snippet:-1",
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_IN",
      url: abs(path),
      title: seo ? title : (meta.ogTitle ?? title),
      description: seo ? description : (meta.ogDescription ?? description),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seo ? title : (meta.ogTitle ?? title),
      description: seo ? description : (meta.ogDescription ?? description),
      images: [image.url],
    },
    ...extra,
  };
}

export const orgId = `${SITE.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": orgId,
    name: SITE.name,
    alternateName: "Rank Up Digitally",
    slogan: "Your Growth Partner",
    description:
      "Rank Up Digitaly is an IT training institute and digital marketing agency in Mohali, Punjab, with branches in Patiala and Kharar. It teaches practical courses in digital marketing, SEO, AI, web development, design and computers, and builds websites and runs SEO and ad campaigns for businesses.",
    url: `${SITE.url}/`,
    logo: abs(SITE.logo),
    image: abs(ogImage("/")),
    telephone: "+91-6284686544",
    priceRange: "₹₹",
    openingHoursSpecification: HOURS.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    contactPoint: ["+91-6284686544", "+91-9653675538"].map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      email: SITE.email,
      contactType: "admissions",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Punjabi"],
    })),
    knowsAbout: ["Digital Marketing", "Search Engine Optimization", "Google Ads", "Meta Ads", "Artificial Intelligence", "Full Stack Web Development", "React", "MEAN Stack", "MERN Stack", "UI UX Design", "Graphic Design", "Web Design", "Computer Courses", "Python", "Java", "PHP", "SQL", "C++"],
    department: BRANCHES.map((b) => ({ "@id": `${abs(b.hub)}#org` })),
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: "140308",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    areaServed: ["Chandigarh", "Mohali", "Kharar", "Patiala", "Punjab"],
    sameAs: Object.values(SITE.social),
  };
}

/** Site name for Google and AI answers (homepage only). */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: ["Rank Up", "RankUp Digitaly"],
    url: `${SITE.url}/`,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: stripHtml(f.q),
      acceptedAnswer: { "@type": "Answer", text: stripHtml(f.a) },
    })),
  };
}

export function courseLd(opts: { name: string; description?: string; path: string; city: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    inLanguage: "en-IN",
    provider: { "@type": "EducationalOrganization", "@id": orgId, name: SITE.name, url: `${SITE.url}/` },
    image: abs(ogImage(opts.path)),
    educationalCredentialAwarded: "Rank Up Digitaly course completion certificate",
    availableLanguage: ["English", "Hindi", "Punjabi"],
    hasCourseInstance: [
      { "@type": "CourseInstance", courseMode: "Onsite", location: { "@type": "Place", name: `${SITE.name} — ${opts.city}`, address: `${opts.city}, Punjab, India` } },
      { "@type": "CourseInstance", courseMode: "Online" },
    ],
  };
}

/** Re-points the branch pages' JSON-LD at the live host (it used www., which redirects). */
export function fixLdUrls<T>(ld: T): T {
  return JSON.parse(JSON.stringify(ld).replaceAll("https://www.rankupdigitaly.com", SITE.url));
}
