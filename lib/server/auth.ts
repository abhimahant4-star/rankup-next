import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectDb } from "./db";
import { Admin } from "@/models/Admin";
import { Teacher } from "@/models/Teacher";
import { SESSION_COOKIE, SESSION_HOURS, signSession, verifySession, type Role, type SessionClaims } from "./token";

export type CurrentUser = { id: string; role: Role; name: string; email: string };

export async function setSessionCookie(claims: SessionClaims) {
  (await cookies()).set(SESSION_COOKIE, await signSession(claims), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}

/**
 * The logged-in user, checked against the database on every request: a deleted or deactivated teacher,
 * or a password change (session version bump), ends the session at once even though the cookie is still signed.
 */
export const currentUser = cache(async (): Promise<CurrentUser | null> => {
  const claims = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!claims) return null;
  await connectDb();
  if (claims.role === "admin") {
    const a = await Admin.findById(claims.sub).lean();
    if (!a || (a.sessionVersion ?? 0) !== claims.v) return null;
    return { id: String(a._id), role: "admin", name: a.name, email: a.email };
  }
  const t = await Teacher.findById(claims.sub).lean();
  if (!t || t.status !== "active" || (t.sessionVersion ?? 0) !== claims.v) return null;
  return { id: String(t._id), role: "teacher", name: t.fullName, email: t.email };
});

/** For pages: the user with this role, or a redirect to the login page. */
export async function requireRole(role: Role): Promise<CurrentUser> {
  const u = await currentUser();
  if (!u) redirect(`/login?next=/${role}`);
  if (u.role !== role) redirect(u.role === "admin" ? "/admin" : "/teacher");
  return u;
}
