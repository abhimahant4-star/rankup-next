import bcrypt from "bcryptjs";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { duplicateMessage, mustGetTeacherDoc, toView } from "@/lib/server/teachers";
import { teacherUpdate } from "@/lib/validation";
import { Attendance } from "@/models/Attendance";
import { Admin } from "@/models/Admin";

type Ctx = RouteContext<"/api/admin/teachers/[id]">;

export const GET = route<Ctx>("admin", async (_req, { params }) => {
  const t = await mustGetTeacherDoc((await params).id);
  return ok({ teacher: toView(t.toObject()) });
});

/** Edit details, change password, activate or deactivate. `photo: null` removes the photo; leaving it out keeps it. */
export const PATCH = route<Ctx>("admin", async (req, { params }) => {
  const { password, photo, status, ...data } = await readJson(req, teacherUpdate);
  const t = await mustGetTeacherDoc((await params).id);
  if (data.username !== t.username && (await Admin.exists({ email: data.username }))) throw new HttpError(409, "This username is already taken.");

  t.set({ ...data, salary: data.salary ?? undefined });
  if (photo !== undefined) t.set({ photo: photo ?? undefined, hasPhoto: Boolean(photo) });
  // A new password or deactivation logs the teacher out of every device.
  if (password) {
    t.passwordHash = await bcrypt.hash(password, 12);
    t.sessionVersion = (t.sessionVersion ?? 0) + 1;
  }
  if (status && status !== t.status) {
    t.status = status;
    if (status === "inactive") t.sessionVersion = (t.sessionVersion ?? 0) + 1;
  }
  try {
    await t.save();
  } catch (e) {
    const msg = duplicateMessage(e);
    if (msg) throw new HttpError(409, msg);
    throw e;
  }
  return ok({ teacher: toView(t.toObject()) });
});

/** Permanently deletes the teacher, their face template and their attendance records. */
export const DELETE = route<Ctx>("admin", async (_req, { params }) => {
  const t = await mustGetTeacherDoc((await params).id);
  await Attendance.deleteMany({ teacher: t._id });
  await t.deleteOne();
  return ok();
});
