import bcrypt from "bcryptjs";
import { connectDb } from "@/lib/server/db";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { duplicateMessage, listTeachers, nextTeacherId, toView } from "@/lib/server/teachers";
import { teacherCreate } from "@/lib/validation";
import { Teacher } from "@/models/Teacher";
import { Admin } from "@/models/Admin";

export const GET = route("admin", async (req) => {
  const p = req.nextUrl.searchParams;
  return ok({ teachers: await listTeachers({ q: p.get("q") ?? "", status: p.get("status") ?? "" }) });
});

export const POST = route("admin", async (req) => {
  const { password, photo, ...data } = await readJson(req, teacherCreate);
  await connectDb();
  if (await Admin.exists({ email: data.username })) throw new HttpError(409, "This username is already taken.");
  try {
    const t = await Teacher.create({
      ...data,
      salary: data.salary ?? undefined,
      teacherId: await nextTeacherId(),
      passwordHash: await bcrypt.hash(password, 12),
      photo: photo ?? undefined,
      hasPhoto: Boolean(photo),
    });
    return ok({ teacher: toView(t.toObject()) }, 201);
  } catch (e) {
    const msg = duplicateMessage(e);
    if (msg) throw new HttpError(409, msg);
    throw e;
  }
});
