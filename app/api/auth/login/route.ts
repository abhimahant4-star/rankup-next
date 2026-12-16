import bcrypt from "bcryptjs";
import { connectDb } from "@/lib/server/db";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { setSessionCookie } from "@/lib/server/auth";
import { login } from "@/lib/validation";
import { Admin } from "@/models/Admin";
import { Teacher } from "@/models/Teacher";
import { LoginFail } from "@/models/Misc";
import { syncEnvAdmin } from "@/lib/server/envAdmin";

const MAX_FAILS = 5;
const LOCK_MINUTES = 15;
// Compared against when the username does not exist, so a wrong username takes as long as a wrong password.
const DUMMY_HASH = "$2b$12$MK.dmiUikzXhAdhXnrB0wO5aLvb/L7qqW5SKmptRZlN6PkQnj/x9a";

/** One login form for admins and teachers. Admins sign in with their email; teachers with username or email. */
export const POST = route(null, async (req) => {
  const { username, password } = await readJson(req, login);
  await connectDb();

  const fails = await LoginFail.findById(username).lean();
  if (fails && fails.count >= MAX_FAILS) throw new HttpError(429, `Too many wrong attempts. Try again in ${LOCK_MINUTES} minutes.`);

  await syncEnvAdmin(username);
  const admin = await Admin.findOne({ email: username }).select("+passwordHash").lean();
  const teacher = admin ? null : await Teacher.findOne({ $or: [{ username }, { email: username }] }).select("+passwordHash").lean();
  const user = admin ?? teacher;
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

  if (!user || !valid) {
    await LoginFail.updateOne(
      { _id: username },
      { $inc: { count: 1 }, $set: { expiresAt: new Date(Date.now() + LOCK_MINUTES * 60000) } },
      { upsert: true },
    );
    throw new HttpError(401, "Wrong username or password.");
  }
  if (teacher && teacher.status !== "active") throw new HttpError(403, "This account is deactivated. Please contact the admin.");

  await LoginFail.deleteOne({ _id: username });
  const role = admin ? "admin" : "teacher";
  await setSessionCookie({
    sub: String(user._id),
    role,
    v: user.sessionVersion ?? 0,
    name: admin ? admin.name : teacher!.fullName,
  });
  return ok({ role, redirect: role === "admin" ? "/admin" : "/teacher" });
});
