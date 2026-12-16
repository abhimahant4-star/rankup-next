import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { connectDb } from "@/lib/server/db";
import { adminPosts, refreshBlog, toPost } from "@/lib/server/blog";
import { blogPost } from "@/lib/validation";
import { readingMinutes } from "@/lib/markdown";
import { istDate } from "@/lib/time";
import { BlogPost } from "@/models/Blog";

export const GET = route("admin", async (req) => ok({ posts: await adminPosts(req.nextUrl.searchParams.get("q") ?? "") }));

export const POST = route("admin", async (req, { user }) => {
  const p = await readJson(req, blogPost);
  await connectDb();
  if (await BlogPost.exists({ slug: p.slug })) throw new HttpError(409, "Another post already uses this URL slug.");
  const doc = await BlogPost.create({
    ...p,
    publishedAt: p.publishedAt ? istDate(p.publishedAt, "09:00") : p.status === "published" ? new Date() : undefined,
    readingMinutes: readingMinutes(p.content),
    updatedBy: `${user.name} (${user.email})`,
  });
  if (doc.status === "published") refreshBlog();
  return ok({ post: toPost(doc.toObject()) }, 201);
});
