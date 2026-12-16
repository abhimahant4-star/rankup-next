import { isValidObjectId } from "mongoose";
import { HttpError, route } from "@/lib/server/api";
import { currentUser } from "@/lib/server/auth";
import { connectDb } from "@/lib/server/db";
import { Teacher } from "@/models/Teacher";

/** A teacher's profile photo. Admins see every photo; a teacher sees only their own. */
export const GET = route<RouteContext<"/api/photo/[id]">>(null, async (_req, { params }) => {
  const { id } = await params;
  const user = await currentUser();
  if (!user) throw new HttpError(401, "Please log in.");
  if (user.role !== "admin" && user.id !== id) throw new HttpError(403, "Not allowed.");
  if (!isValidObjectId(id)) throw new HttpError(404, "Not found.");
  await connectDb();
  const t = await Teacher.findById(id).select("+photo").lean();
  const m = t?.photo?.match(/^data:image\/jpeg;base64,(.+)$/);
  if (!m) throw new HttpError(404, "No photo.");
  return new Response(Buffer.from(m[1], "base64"), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" },
  });
});
