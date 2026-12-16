import { ok, readJson, route } from "@/lib/server/api";
import { connectDb } from "@/lib/server/db";
import { imageUrl } from "@/lib/server/blog";
import { blogImage } from "@/lib/validation";
import { BlogImage } from "@/models/Blog";

/** Stores an image for a blog post (resized in the browser first) and returns its public URL. */
export const POST = route("admin", async (req) => {
  const { dataUrl, width, height, name } = await readJson(req, blogImage);
  const [, type, b64] = dataUrl.match(/^data:(image\/[a-z]+);base64,(.+)$/)!;
  await connectDb();
  const img = await BlogImage.create({ data: Buffer.from(b64, "base64"), contentType: type, width, height, name });
  return ok({ id: String(img._id), url: imageUrl(String(img._id)) }, 201);
});
