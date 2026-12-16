import { isValidObjectId } from "mongoose";
import { connectDb } from "@/lib/server/db";
import { BlogImage } from "@/models/Blog";

/** Public blog image. Images never change once uploaded, so browsers and the CDN may keep them for a year. */
export async function GET(_req: Request, { params }: RouteContext<"/api/blog-image/[id]">) {
  const { id } = await params;
  if (!isValidObjectId(id)) return new Response("Not found", { status: 404 });
  try {
    await connectDb();
    const img = await BlogImage.findById(id).lean();
    if (!img) return new Response("Not found", { status: 404 });
    // lean() returns a BSON Binary (bytes in .buffer) rather than a Node Buffer.
    const raw = (img.data as unknown as { buffer?: Uint8Array }).buffer ?? (img.data as unknown as Uint8Array);
    const body = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength) as ArrayBuffer;
    return new Response(body, {
      headers: {
        "Content-Type": img.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Error", { status: 500 });
  }
}
