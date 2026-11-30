import type { MetadataRoute } from "next";
import { COURSES, LANGUAGES, PATIALA, PATIALA_HUB, SERVICES } from "@/lib/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({
    url: abs(path),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "daily"),
    ...COURSES.map((c) => entry(c.href, 0.9)),
    ...LANGUAGES.map((c) => entry(c.href, 0.85)),
    entry(PATIALA_HUB, 0.9),
    ...PATIALA.map((c) => entry(c.href, 0.85)),
    ...SERVICES.map((c) => entry(c.href, 0.8, "monthly")),
    entry("/about", 0.6, "monthly"),
    entry("/contact-us", 0.6, "monthly"),
  ];
}
