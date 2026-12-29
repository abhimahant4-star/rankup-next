import type { MetadataRoute } from "next";
import { BRANCHES, COURSES, LANGUAGES, MOHALI, SERVICES } from "@/lib/site";
import { abs, ogImage } from "@/lib/seo";
import gallery from "@/content/gallery.json";
import { publishedPosts } from "@/lib/server/blog";

// Rebuilt hourly, and at once when a blog post is published or changed (refreshBlog).
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await publishedPosts().catch(() => []);
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly", images: string[] = []) => ({
    url: abs(path),
    lastModified: now,
    changeFrequency,
    priority,
    // Image sitemap: the page's share image plus any photos on it.
    images: [ogImage(path), ...images].map(abs),
  });
  return [
    entry("/", 1, "daily"),
    ...COURSES.map((c) => entry(c.href, 0.9)),
    ...LANGUAGES.map((c) => entry(c.href, 0.85)),
    entry(MOHALI.hub, 0.9),
    ...BRANCHES.flatMap((b) => [entry(b.hub, 0.9), ...b.courses.map((c) => entry(c.href, 0.85))]),
    ...SERVICES.map((c) => entry(c.href, 0.8, "monthly")),
    entry("/about", 0.6, "monthly"),
    entry("/gallery", 0.6, "weekly", gallery.images.map((i) => i.src)),
    entry("/jobs", 0.8, "weekly"),
    { ...entry("/blog", 0.7, "daily"), lastModified: posts[0]?.publishedAt ? new Date(posts[0].publishedAt) : now },
    ...posts.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt ?? p.publishedAt ?? now),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: p.cover ? [abs(`/api/blog-image/${p.cover}`)] : [abs(ogImage("/blog"))],
    })),
    entry("/contact-us", 0.6, "monthly"),
  ];
}
