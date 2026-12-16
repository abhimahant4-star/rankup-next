import { isValidObjectId } from "mongoose";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { connectDb } from "@/lib/server/db";
import { refreshBlog, toPost } from "@/lib/server/blog";
import { blogPost } from "@/lib/validation";
import { readingMinutes } from "@/lib/markdown";
import { istDate } from "@/lib/time";
import { BlogPost } from "@/models/Blog";

type Ctx = RouteContext<"/api/admin/blog/[id]">;

async function find(id: string) {
  if (!isValidObjectId(id)) throw new HttpError(404, "Post not found.");
  await connectDb();
  const p = await BlogPost.findById(id);
  if (!p) throw new HttpError(404, "Post not found.");
  return p;
}

export const GET = route<Ctx>("admin", async (_req, { params }) => ok({ post: toPost((await find((await params).id)).toObject()) }));

export const PATCH = route<Ctx>("admin", async (req, { params, user }) => {
  const p = await readJson(req, blogPost);
  const doc = await find((await params).id);
  if (p.slug !== doc.slug && (await BlogPost.exists({ slug: p.slug }))) throw new HttpError(409, "Another post already uses this URL slug.");
  const wasPublished = doc.status === "published";
  doc.set({
    ...p,
    // Keep the original publish date unless the admin sets one; first publish gets "now".
    publishedAt: p.publishedAt ? istDate(p.publishedAt, "09:00") : (doc.publishedAt ?? (p.status === "published" ? new Date() : undefined)),
    readingMinutes: readingMinutes(p.content),
    updatedBy: `${user.name} (${user.email})`,
  });
  await doc.save();
  if (wasPublished || doc.status === "published") refreshBlog();
  return ok({ post: toPost(doc.toObject()) });
});

export const DELETE = route<Ctx>("admin", async (_req, { params }) => {
  const doc = await find((await params).id);
  await doc.deleteOne();
  refreshBlog();
  return ok();
});
