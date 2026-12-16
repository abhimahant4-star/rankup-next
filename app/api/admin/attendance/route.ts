import { Types } from "mongoose";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { mustGetTeacherDoc } from "@/lib/server/teachers";
import { dayReport, monthSummary, recordView } from "@/lib/server/attendance";
import { correction, day, month } from "@/lib/validation";
import { Attendance } from "@/models/Attendance";
import { dayKey, istDate, monthKey } from "@/lib/time";

/** ?date=YYYY-MM-DD → that day for every teacher; ?month=YYYY-MM → month summary per teacher. */
export const GET = route("admin", async (req) => {
  const p = req.nextUrl.searchParams;
  if (p.get("month")) return ok({ month: p.get("month"), rows: await monthSummary(month.parse(p.get("month") ?? monthKey())) });
  const teacher = p.get("teacher");
  if (teacher && !Types.ObjectId.isValid(teacher)) throw new HttpError(400, "Invalid teacher.");
  return ok({ rows: await dayReport(day.parse(p.get("date") ?? dayKey()), teacher ?? undefined) });
});

/**
 * Manual correction by an admin. Both times empty = mark absent. Every change keeps the old and new
 * times, who made it, when, and the reason.
 */
export const PATCH = route("admin", async (req, { user }) => {
  const c = await readJson(req, correction);
  const t = await mustGetTeacherDoc(c.teacherId);
  if (c.date > dayKey()) throw new HttpError(400, "You cannot set attendance for a future date.");
  const checkIn = c.checkIn ? istDate(c.date, c.checkIn) : undefined;
  const checkOut = c.checkOut ? istDate(c.date, c.checkOut) : undefined;
  const now = Date.now();
  if ((checkIn && checkIn.getTime() > now) || (checkOut && checkOut.getTime() > now)) throw new HttpError(400, "Times cannot be in the future.");

  const existing = await Attendance.findOne({ teacher: t._id, date: c.date });
  if (!existing && !checkIn) throw new HttpError(400, "There is no record to clear for this day.");
  const rec = existing ?? new Attendance({ teacher: t._id, date: c.date });
  const before = { checkIn: rec.checkIn ?? undefined, checkOut: rec.checkOut ?? undefined };
  const same = before.checkIn?.getTime() === checkIn?.getTime() && before.checkOut?.getTime() === checkOut?.getTime();
  if (same) throw new HttpError(400, "Nothing changed.");

  rec.set({
    checkIn,
    checkOut,
    checkInMethod: checkIn ? (before.checkIn?.getTime() === checkIn.getTime() ? rec.checkInMethod : "manual") : undefined,
    checkOutMethod: checkOut ? (before.checkOut?.getTime() === checkOut.getTime() ? rec.checkOutMethod : "manual") : undefined,
  });
  rec.corrections.push({ at: new Date(), by: `${user.name} (${user.email})`, reason: c.reason, before, after: { checkIn, checkOut } });
  await rec.save();
  return ok({ record: recordView(rec.toObject()) });
});
