import "server-only";
import { isValidObjectId } from "mongoose";
import { connectDb } from "./db";
import { JOB_STATUS, type JobStatus } from "@/lib/jobs";
import { JobApplication } from "@/models/JobApplication";

export type Application = {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  lookingFor: string;
  field: string;
  qualification: string;
  experience: string;
  student: string;
  skills: string;
  resumeUrl: string;
  message: string;
  status: JobStatus;
  notes: string;
  updatedBy: string;
  createdAt: Date;
};

export const PAGE_SIZE = 50;

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- lean documents
const toApplication = (a: any): Application => ({
  id: String(a._id),
  fullName: a.fullName,
  mobile: a.mobile,
  email: a.email,
  city: a.city,
  lookingFor: a.lookingFor,
  field: a.field,
  qualification: a.qualification,
  experience: a.experience,
  student: a.student,
  skills: a.skills ?? "",
  resumeUrl: a.resumeUrl ?? "",
  message: a.message ?? "",
  status: a.status,
  notes: a.notes ?? "",
  updatedBy: a.updatedBy ?? "",
  createdAt: a.createdAt,
});

/** One page of applications, newest first, plus how many there are in each status. */
export async function listApplications({ q = "", status = "", page = 1 }: { q?: string; status?: string; page?: number }) {
  await connectDb();
  const term = q.trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const filter: Record<string, unknown> = {};
  if ((JOB_STATUS as readonly string[]).includes(status)) filter.status = status;
  if (term) filter.$or = ["fullName", "mobile", "email", "city", "field", "lookingFor"].map((k) => ({ [k]: new RegExp(term, "i") }));
  const [rows, total, groups] = await Promise.all([
    JobApplication.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    JobApplication.countDocuments(filter),
    JobApplication.aggregate<{ _id: JobStatus; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
  ]);
  const counts = Object.fromEntries(JOB_STATUS.map((s) => [s, groups.find((g) => g._id === s)?.n ?? 0])) as Record<JobStatus, number>;
  return { rows: rows.map(toApplication), total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)), counts };
}

export async function getApplication(id: string) {
  if (!isValidObjectId(id)) return null;
  await connectDb();
  const a = await JobApplication.findById(id).lean();
  return a ? toApplication(a) : null;
}

export async function newApplicationCount() {
  await connectDb();
  return JobApplication.countDocuments({ status: "new" });
}
