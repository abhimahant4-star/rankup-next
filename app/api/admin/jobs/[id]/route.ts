import { isValidObjectId } from "mongoose";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { connectDb } from "@/lib/server/db";
import { jobUpdate } from "@/lib/validation";
import { JobApplication } from "@/models/JobApplication";

type Ctx = RouteContext<"/api/admin/jobs/[id]">;

async function find(id: string) {
  if (!isValidObjectId(id)) throw new HttpError(404, "Application not found.");
  await connectDb();
  const a = await JobApplication.findById(id);
  if (!a) throw new HttpError(404, "Application not found.");
  return a;
}

export const PATCH = route<Ctx>("admin", async (req, { params, user }) => {
  const data = await readJson(req, jobUpdate);
  const doc = await find((await params).id);
  doc.set({ ...data, updatedBy: user.name });
  await doc.save();
  return ok();
});

export const DELETE = route<Ctx>("admin", async (_req, { params }) => {
  await (await find((await params).id)).deleteOne();
  return ok();
});
