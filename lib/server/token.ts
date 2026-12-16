import { SignJWT, jwtVerify } from "jose";

/** Signed session and challenge tokens (HS256). Kept free of DB code so proxy.ts can use it. */
export type Role = "admin" | "teacher";
export type SessionClaims = { sub: string; role: Role; v: number; name: string };

export const SESSION_COOKIE = "rud_session";
export const SESSION_HOURS = 12;

function key() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET is missing or shorter than 32 characters.");
  return new TextEncoder().encode(s);
}

export async function signToken(claims: Record<string, unknown>, ttl: string, audience: string) {
  return new SignJWT(claims).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setAudience(audience).setExpirationTime(ttl).sign(key());
}

export async function verifyToken<T>(token: string | undefined, audience: string): Promise<T | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { audience, algorithms: ["HS256"] });
    return payload as T;
  } catch {
    return null;
  }
}

export const signSession = (c: SessionClaims) => signToken(c, `${SESSION_HOURS}h`, "session");
export const verifySession = (t?: string) => verifyToken<SessionClaims>(t, "session");
