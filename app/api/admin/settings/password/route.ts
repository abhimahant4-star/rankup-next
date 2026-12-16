import bcrypt from "bcryptjs";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { setSessionCookie } from "@/lib/server/auth";
import { changePassword } from "@/lib/validation";
import { Admin } from "@/models/Admin";
import { isEnvAdmin } from "@/lib/server/envAdmin";

/** Changes the admin's own password; logs out their other devices and keeps this one signed in. */
export const POST = route("admin", async (req, { user }) => {
  const { current, next } = await readJson(req, changePassword);
  if (isEnvAdmin(user.email)) throw new HttpError(400, "This admin's password is set by ADMIN_PASSWORD in the environment file. Change it there (and in Vercel).");
  const a = await Admin.findById(user.id).select("+passwordHash");
  if (!a || !(await bcrypt.compare(current, a.passwordHash))) throw new HttpError(400, "Current password is wrong.");
  a.passwordHash = await bcrypt.hash(next, 12);
  a.sessionVersion = (a.sessionVersion ?? 0) + 1;
  await a.save();
  await setSessionCookie({ sub: user.id, role: "admin", v: a.sessionVersion, name: a.name });
  return ok();
});
