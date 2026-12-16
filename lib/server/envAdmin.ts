import "server-only";
import bcrypt from "bcryptjs";
import { Admin } from "@/models/Admin";

/**
 * The main admin comes from ADMIN_EMAIL / ADMIN_PASSWORD (and optional ADMIN_NAME) in the environment.
 * The env file is the source of truth: the account is created on its first login, and when the env
 * password changes, the stored password follows (and old sessions end).
 */
export function envAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email || !password) return null;
  if (password.length < 8) {
    console.warn("ADMIN_PASSWORD must be at least 8 characters; the env admin is disabled.");
    return null;
  }
  return { email, password, name: process.env.ADMIN_NAME?.trim() || "Admin" };
}

export const isEnvAdmin = (email: string) => envAdmin()?.email === email.toLowerCase();

/** Called before a login attempt with the env admin's email: creates or syncs that admin account. */
export async function syncEnvAdmin(username: string) {
  const env = envAdmin();
  if (!env || env.email !== username) return;
  const existing = await Admin.findOne({ email: env.email }).select("+passwordHash");
  if (!existing) {
    await Admin.create({ name: env.name, email: env.email, passwordHash: await bcrypt.hash(env.password, 12) });
    return;
  }
  if (!(await bcrypt.compare(env.password, existing.passwordHash))) {
    existing.passwordHash = await bcrypt.hash(env.password, 12);
    existing.sessionVersion = (existing.sessionVersion ?? 0) + 1;
  }
  if (existing.name !== env.name) existing.name = env.name;
  if (existing.isModified()) await existing.save();
}
