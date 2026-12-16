import "server-only";
import { isValidObjectId } from "mongoose";
import { connectDb } from "./db";
import { HttpError } from "./api";
import { Teacher } from "@/models/Teacher";
import { Counter } from "@/models/Misc";

/** Teacher as sent to pages and the browser: no password hash, photo or face template. */
export type TeacherView = {
  id: string;
  teacherId: string;
  fullName: string;
  fatherName: string;
  mobile: string;
  email: string;
  address: string;
  qualification: string;
  department: string;
  joiningDate: string;
  salary: number | null;
  username: string;
  status: "active" | "inactive";
  hasPhoto: boolean;
  faceRegistered: boolean;
  faceRegisteredAt: string | null;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- lean documents
export function toView(t: any): TeacherView {
  return {
    id: String(t._id),
    teacherId: t.teacherId,
    fullName: t.fullName,
    fatherName: t.fatherName,
    mobile: t.mobile,
    email: t.email,
    address: t.address,
    qualification: t.qualification,
    department: t.department,
    joiningDate: t.joiningDate,
    salary: t.salary ?? null,
    username: t.username,
    status: t.status,
    hasPhoto: Boolean(t.hasPhoto),
    faceRegistered: Boolean(t.faceRegistered),
    faceRegisteredAt: t.face?.registeredAt ? new Date(t.face.registeredAt).toISOString() : null,
  };
}

/** Next teacher ID: RUD-T0001, RUD-T0002, … (atomic, never reused even after a delete). */
export async function nextTeacherId() {
  const c = await Counter.findOneAndUpdate({ _id: "teacher" }, { $inc: { seq: 1 } }, { upsert: true, new: true }).lean();
  return `RUD-T${String(c!.seq).padStart(4, "0")}`;
}

export const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function listTeachers({ q = "", status = "" }: { q?: string; status?: string } = {}) {
  await connectDb();
  const filter: Record<string, unknown> = {};
  if (status === "active" || status === "inactive") filter.status = status;
  const term = q.trim().slice(0, 60);
  if (term) {
    const rx = new RegExp(escapeRegex(term), "i");
    filter.$or = [{ fullName: rx }, { teacherId: rx }, { mobile: rx }, { email: rx }, { department: rx }];
  }
  const rows = await Teacher.find(filter).select("+face").sort({ status: 1, fullName: 1 }).lean();
  return rows.map(toView);
}

export async function getTeacher(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectDb();
  const t = await Teacher.findById(id).select("+face").lean();
  return t ? toView(t) : null;
}

export async function mustGetTeacherDoc(id: string, select = "") {
  if (!isValidObjectId(id)) throw new HttpError(404, "Teacher not found.");
  await connectDb();
  const t = await Teacher.findById(id).select(select);
  if (!t) throw new HttpError(404, "Teacher not found.");
  return t;
}

/** Duplicate-key errors from MongoDB, as a readable message. */
export function duplicateMessage(e: unknown) {
  const err = e as { code?: number; keyPattern?: Record<string, unknown> };
  if (err?.code !== 11000) return null;
  if (err.keyPattern?.username) return "This username is already taken.";
  if (err.keyPattern?.teacherId) return "Teacher ID clash, please try again.";
  return "This record already exists.";
}
