import "server-only";
import { Types } from "mongoose";
import { connectDb } from "./db";
import { toView, type TeacherView } from "./teachers";
import { Attendance } from "@/models/Attendance";
import { Teacher } from "@/models/Teacher";
import { dayKey, daysOfMonth, isOffDay, workedMs } from "@/lib/time";

export type DayStatus = "present" | "working" | "no-checkout" | "pending" | "absent" | "off" | "upcoming" | "not-joined";

export type RecordView = {
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  workedMs: number;
  checkInMethod: string | null;
  checkOutMethod: string | null;
  corrections: { at: string; by: string; reason: string }[];
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- lean documents
export function recordView(r: any): RecordView {
  return {
    date: r.date,
    checkIn: r.checkIn ? new Date(r.checkIn).toISOString() : null,
    checkOut: r.checkOut ? new Date(r.checkOut).toISOString() : null,
    workedMs: workedMs(r.checkIn, r.checkOut),
    checkInMethod: r.checkInMethod ?? null,
    checkOutMethod: r.checkOutMethod ?? null,
    corrections: (r.corrections ?? []).map((c: { at: Date; by: string; reason: string }) => ({ at: new Date(c.at).toISOString(), by: c.by, reason: c.reason })),
  };
}

/** What a day looks like for one teacher. */
export function statusOf(day: string, rec: RecordView | null, joiningDate: string, today = dayKey()): DayStatus {
  if (rec?.checkIn) return rec.checkOut ? "present" : day === today ? "working" : "no-checkout";
  if (day > today) return "upcoming";
  if (day < joiningDate) return "not-joined";
  if (isOffDay(day)) return "off";
  return day === today ? "pending" : "absent"; // today is not "absent" until the day is over
}

/** Counted as present: checked in that day (with or without a check-out). */
export const isPresent = (s: DayStatus) => s === "present" || s === "working" || s === "no-checkout";

export type DayRow = { teacher: TeacherView; record: RecordView | null; status: DayStatus };

/** Every teacher for one day: active teachers, plus inactive ones who have a record that day. */
export async function dayReport(day: string, teacherId?: string): Promise<DayRow[]> {
  await connectDb();
  const recs = await Attendance.find({ date: day, ...(teacherId ? { teacher: new Types.ObjectId(teacherId) } : {}) }).lean();
  const byTeacher = new Map(recs.map((r) => [String(r.teacher), recordView(r)]));
  const teachers = await Teacher.find(
    teacherId ? { _id: teacherId } : { $or: [{ status: "active" }, { _id: { $in: recs.map((r) => r.teacher) } }] },
  )
    .sort({ fullName: 1 })
    .lean();
  return teachers.map((t) => {
    const v = toView(t);
    const record = byTeacher.get(v.id) ?? null;
    return { teacher: v, record, status: statusOf(day, record, v.joiningDate) };
  });
}

export type MonthDay = { date: string; status: DayStatus; record: RecordView | null };

/** One teacher's month, day by day, with totals. */
export async function monthReport(teacher: TeacherView, month: string) {
  await connectDb();
  const recs = await Attendance.find({ teacher: new Types.ObjectId(teacher.id), date: { $regex: `^${month}-` } }).lean();
  const byDay = new Map(recs.map((r) => [r.date, recordView(r)]));
  const today = dayKey();
  const days: MonthDay[] = daysOfMonth(month).map((date) => {
    const record = byDay.get(date) ?? null;
    return { date, record, status: statusOf(date, record, teacher.joiningDate, today) };
  });
  return { days, totals: totalsOf(days) };
}

export function totalsOf(days: { status: DayStatus; record: RecordView | null }[]) {
  return {
    present: days.filter((d) => isPresent(d.status)).length,
    absent: days.filter((d) => d.status === "absent").length,
    off: days.filter((d) => d.status === "off").length,
    noCheckout: days.filter((d) => d.status === "no-checkout").length,
    workedMs: days.reduce((s, d) => s + (d.record?.checkOut ? d.record.workedMs : 0), 0),
  };
}

/** Month summary for every teacher: days present / absent and hours, for the admin's monthly report. */
export async function monthSummary(month: string) {
  await connectDb();
  const recs = await Attendance.find({ date: { $regex: `^${month}-` } }).lean();
  const teachers = await Teacher.find({ $or: [{ status: "active" }, { _id: { $in: recs.map((r) => r.teacher) } }] })
    .sort({ fullName: 1 })
    .lean();
  const today = dayKey();
  return teachers.map((t) => {
    const v = toView(t);
    const mine = new Map(recs.filter((r) => String(r.teacher) === v.id).map((r) => [r.date, recordView(r)]));
    const days = daysOfMonth(month).map((date) => {
      const record = mine.get(date) ?? null;
      return { date, record, status: statusOf(date, record, v.joiningDate, today) };
    });
    return { teacher: v, days, totals: totalsOf(days) };
  });
}
