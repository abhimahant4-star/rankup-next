import { z } from "zod";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { issueChallenge } from "@/lib/server/face";
import { connectDb } from "@/lib/server/db";
import { Teacher } from "@/models/Teacher";
import { Attendance } from "@/models/Attendance";
import { dayKey } from "@/lib/time";

/** Starts a face check for the logged-in teacher, after checking the action is allowed right now. */
export const POST = route("teacher", async (req, { user }) => {
  const { action } = await readJson(req, z.object({ action: z.enum(["check-in", "check-out"]) }));
  await connectDb();
  const t = await Teacher.findById(user.id).lean();
  if (!t?.faceRegistered) throw new HttpError(409, "Your face is not registered yet. Please ask the admin.");
  const rec = await Attendance.findOne({ teacher: user.id, date: dayKey() }).lean();
  if (action === "check-in" && rec?.checkIn) throw new HttpError(409, "You have already checked in today.");
  if (action === "check-out" && !rec?.checkIn) throw new HttpError(409, "Please check in first.");
  if (action === "check-out" && rec?.checkOut) throw new HttpError(409, "You have already checked out today.");
  return ok(await issueChallenge(user.id, action));
});
