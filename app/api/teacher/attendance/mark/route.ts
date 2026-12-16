import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { verifyAttempt } from "@/lib/server/face";
import { recordView } from "@/lib/server/attendance";
import { connectDb } from "@/lib/server/db";
import { markAttendance } from "@/lib/validation";
import { Teacher } from "@/models/Teacher";
import { Attendance } from "@/models/Attendance";
import { dayKey } from "@/lib/time";

/**
 * Marks check-in or check-out for the logged-in teacher only (the teacher comes from the session, never
 * from the request). The face is matched against that teacher's own template, and the time is the server's.
 */
export const POST = route("teacher", async (req, { user }) => {
  const { token, action, frames } = await readJson(req, markAttendance);
  await connectDb();
  const t = await Teacher.findById(user.id).select("+face").lean();
  const samples = t?.face?.descriptors as number[][] | undefined;
  if (!t?.faceRegistered || !samples?.length) throw new HttpError(409, "Your face is not registered yet. Please ask the admin.");

  const dist = await verifyAttempt(user.id, action, token, frames, samples);
  const now = new Date(); // server time, India date
  const date = dayKey(now);

  if (action === "check-in") {
    try {
      const rec = await Attendance.create({ teacher: t._id, date, checkIn: now, checkInMethod: "face", checkInDistance: dist });
      return ok({ action, record: recordView(rec.toObject()) });
    } catch (e) {
      if ((e as { code?: number }).code === 11000) {
        // A record may exist without a check-in (an admin cleared it): fill it in.
        const rec = await Attendance.findOneAndUpdate(
          { teacher: t._id, date, checkIn: null },
          { $set: { checkIn: now, checkInMethod: "face", checkInDistance: dist } },
          { new: true },
        ).lean();
        if (rec) return ok({ action, record: recordView(rec) });
        throw new HttpError(409, "You have already checked in today.");
      }
      throw e;
    }
  }

  const rec = await Attendance.findOneAndUpdate(
    { teacher: t._id, date, checkIn: { $ne: null }, checkOut: null },
    { $set: { checkOut: now, checkOutMethod: "face", checkOutDistance: dist } },
    { new: true },
  ).lean();
  if (!rec) {
    const existing = await Attendance.findOne({ teacher: t._id, date }).lean();
    throw new HttpError(409, existing?.checkOut ? "You have already checked out today." : "Please check in first.");
  }
  return ok({ action, record: recordView(rec) });
});
