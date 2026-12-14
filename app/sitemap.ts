import type { MetadataRoute } from "next";
import { BRANCHES, COURSES, LANGUAGES, SERVICES } from "@/lib/site";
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
    ...BRANCHES.flatMap((b) => [entry(b.hub, 0.9), ...b.courses.map((c) => entry(c.href, 0.85))]),
    ...SERVICES.map((c) => entry(c.href, 0.8, "monthly")),
    entry("/about", 0.6, "monthly"),
    entry("/gallery", 0.6, "weekly"),
    entry("/contact-us", 0.6, "monthly"),
  ];
}
