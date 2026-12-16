import "server-only";
import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
import { connectDb, isDbConfigured } from "./db";
import { BlogPost } from "@/models/Blog";

export type PostCard = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string | null;
  updatedAt: string | null;
  readingMinutes: number;
  status: "draft" | "published";
};
export type PostFull = PostCard & { content: string; seoTitle: string; seoDescription: string };

export const imageUrl = (id: string) => (id ? `/api/blog-image/${id}` : "");

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- lean documents
export function toPost(p: any): PostFull {
  return {
    id: String(p._id),
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    cover: p.cover ?? "",
    coverAlt: p.coverAlt ?? "",
    category: p.category,
    tags: p.tags ?? [],
    author: p.author,
    publishedAt: p.publishedAt ? new Date(p.publishedAt).toISOString() : null,
    updatedAt: p.updatedAt ? new Date(p.updatedAt).toISOString() : null,
    readingMinutes: p.readingMinutes ?? 1,
    status: p.status,
    content: p.content ?? "",
    seoTitle: p.seoTitle ?? "",
    seoDescription: p.seoDescription ?? "",
  };
}

const card = (p: PostFull): PostCard => ({
  id: p.id,
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt,
  cover: p.cover,
  coverAlt: p.coverAlt,
  category: p.category,
  tags: p.tags,
  author: p.author,
  publishedAt: p.publishedAt,
  updatedAt: p.updatedAt,
  readingMinutes: p.readingMinutes,
  status: p.status,
});

/** Published posts, newest first. Empty when the database is not configured (e.g. a build without env). */
export async function publishedPosts({ category, limit = 100 }: { category?: string; limit?: number } = {}) {
  if (!isDbConfigured()) return [];
  await connectDb();
  const rows = await BlogPost.find({ status: "published", publishedAt: { $lte: new Date() }, ...(category ? { category } : {}) })
    .select("-content")
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();
  return rows.map((r) => card(toPost(r)));
}

export async function publishedPost(slug: string) {
  if (!isDbConfigured()) return null;
  await connectDb();
  const p = await BlogPost.findOne({ slug, status: "published", publishedAt: { $lte: new Date() } }).lean();
  return p ? toPost(p) : null;
}

export async function relatedPosts(post: PostFull, limit = 3) {
  const same = (await publishedPosts({ category: post.category, limit: limit + 1 })).filter((p) => p.id !== post.id);
  if (same.length >= limit) return same.slice(0, limit);
  const more = (await publishedPosts({ limit: limit + 4 })).filter((p) => p.id !== post.id && !same.some((s) => s.id === p.id));
  return [...same, ...more].slice(0, limit);
}

export async function adminPosts(q = "") {
  await connectDb();
  const term = q.trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rows = await BlogPost.find(term ? { $or: [{ title: new RegExp(term, "i") }, { category: new RegExp(term, "i") }] } : {})
    .select("-content")
    .sort({ updatedAt: -1 })
    .lean();
  return rows.map((r) => card(toPost(r)));
}

export async function adminPost(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectDb();
  const p = await BlogPost.findById(id).lean();
  return p ? toPost(p) : null;
}

/** Refreshes the cached public pages after a post changes: the index, every post page (their
 *  "Keep reading" lists can change too) and the sitemap. */
export function refreshBlog() {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
}
