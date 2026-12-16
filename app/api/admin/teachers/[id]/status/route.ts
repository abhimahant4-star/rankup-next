import { z } from "zod";
import { ok, readJson, route } from "@/lib/server/api";
import { mustGetTeacherDoc } from "@/lib/server/teachers";

/** Activate or deactivate. Deactivating logs the teacher out at once and blocks login and attendance. */
export const POST = route<RouteContext<"/api/admin/teachers/[id]/status">>("admin", async (req, { params }) => {
  const { status } = await readJson(req, z.object({ status: z.enum(["active", "inactive"]) }));
  const t = await mustGetTeacherDoc((await params).id);
  if (t.status !== status) {
    t.status = status;
    if (status === "inactive") t.sessionVersion = (t.sessionVersion ?? 0) + 1;
    await t.save();
  }
  return ok({ status });
});
