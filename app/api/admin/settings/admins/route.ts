import bcrypt from "bcryptjs";
import { HttpError, ok, readJson, route } from "@/lib/server/api";
import { adminCreate } from "@/lib/validation";
import { Admin } from "@/models/Admin";
import { Teacher } from "@/models/Teacher";

/** Adds another admin account. */
export const POST = route("admin", async (req) => {
  const { name, email, password } = await readJson(req, adminCreate);
  if ((await Admin.exists({ email })) || (await Teacher.exists({ username: email }))) throw new HttpError(409, "This email is already used by another account.");
  await Admin.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  return ok({}, 201);
});
