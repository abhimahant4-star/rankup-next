import type { Metadata } from "next";
import { SITE } from "./site";
import type { Meta } from "./types";

export const abs = (p: string) => (p === "/" ? `${SITE.url}/` : `${SITE.url}${p}`);

/** Page metadata built from the original page's <head>, with a canonical on the live (non-www) host. */
export function pageMetadata(meta: Meta, path: string, extra: Partial<Metadata> = {}): Metadata {
  const title = meta.title;
  const description = meta.description;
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
      title: meta.ogTitle ?? title,
      description: meta.ogDescription ?? description,
      images: [{ url: abs(SITE.logo), alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle ?? title,
      description: meta.ogDescription ?? description,
      images: [abs(SITE.logo)],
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
    url: `${SITE.url}/`,
    logo: abs(SITE.logo),
    image: abs(SITE.logo),
    telephone: "+91-6284686544",
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    areaServed: ["Mohali", "Chandigarh", "Patiala", "Kharar", "Punjab"],
    sameAs: Object.values(SITE.social),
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
