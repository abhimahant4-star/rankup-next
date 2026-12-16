import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { mustGetTeacherDoc } from "@/lib/server/teachers";
import { faceRegister } from "@/lib/validation";
import { bestDistance, distance, DUPLICATE_DISTANCE, SAMPLE_DISTANCE } from "@/lib/liveness";
import { Teacher } from "@/models/Teacher";

type Ctx = RouteContext<"/api/admin/face/[id]">;

/** Saves a teacher's face template (3–10 samples) after checking the samples agree and the face is not another teacher's. */
export const POST = route<Ctx>("admin", async (req, { params, user }) => {
  const { descriptors } = await readJson(req, faceRegister);
  const t = await mustGetTeacherDoc((await params).id);

  // All samples must be the same person (catches a second face sneaking into the frame).
  for (let i = 0; i < descriptors.length; i++)
    for (let j = i + 1; j < descriptors.length; j++)
      if (distance(descriptors[i], descriptors[j]) > SAMPLE_DISTANCE) throw new HttpError(422, "The samples do not look like the same person. Make sure only the teacher is in front of the camera and try again.");

  // One face, one teacher: refuse a face already registered to someone else.
  const others = await Teacher.find({ _id: { $ne: t._id }, faceRegistered: true }).select("+face fullName teacherId").lean();
  for (const o of others) {
    const samples = o.face?.descriptors as number[][] | undefined;
    if (!samples?.length) continue;
    const d = Math.min(...descriptors.map((x) => bestDistance(x, samples)));
    if (d < DUPLICATE_DISTANCE) throw new HttpError(409, `This face is already registered for ${o.fullName} (${o.teacherId}).`);
  }

  const now = new Date();
  t.set({ face: { descriptors, registeredAt: now, registeredBy: `${user.name} (${user.email})`, consentAt: now }, faceRegistered: true });
  await t.save();
  return ok({ registeredAt: now.toISOString() });
});

/** Deletes the face template; the teacher cannot mark attendance until registered again. */
export const DELETE = route<Ctx>("admin", async (_req, { params }) => {
  const t = await mustGetTeacherDoc((await params).id);
  t.set({ face: undefined, faceRegistered: false });
  await t.save();
  return ok();
});
