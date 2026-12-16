import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/server/token";

/**
 * First gate for the staff portal: no valid session cookie → login page; wrong role → own dashboard.
 * Pages and API routes check again against the database (deactivated teachers, password changes).
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const need = pathname.startsWith("/admin") ? "admin" : "teacher";
  const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  if (session.role !== need) return NextResponse.redirect(new URL(session.role === "admin" ? "/admin" : "/teacher", req.url));
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = { matcher: ["/admin", "/admin/:path*", "/teacher", "/teacher/:path*"] };
