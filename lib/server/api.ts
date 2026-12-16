import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { ZodError, type ZodType } from "zod";
import { DbNotConfiguredError } from "./db";
import { currentUser, type CurrentUser } from "./auth";
import type { Role } from "./token";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const ok = (data: unknown = { ok: true }, status = 200) => NextResponse.json(data, { status });

/** Blocks cross-site form posts: a state-changing request must come from this site's own pages. */
function checkOrigin(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD") return;
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) throw new HttpError(403, "Request blocked (wrong origin).");
}

export async function readJson<T>(req: NextRequest, schema: ZodType<T>): Promise<T> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    throw new HttpError(400, "Invalid JSON body.");
  }
  return schema.parse(body);
}

type Handler<C> = (req: NextRequest, ctx: C & { user: CurrentUser }) => Promise<Response>;

/**
 * Wraps a route handler: checks origin and role, and turns errors into JSON responses.
 * `role: null` allows anonymous requests (login).
 */
export function route<C = object>(role: Role | null, fn: Handler<C>) {
  return async (req: NextRequest, ctx: C) => {
    try {
      checkOrigin(req);
      let user = null as CurrentUser | null;
      if (role) {
        user = await currentUser();
        if (!user) throw new HttpError(401, "Please log in again.");
        if (user.role !== role) throw new HttpError(403, "You do not have access to this.");
      }
      return await fn(req, { ...ctx, user: user as CurrentUser });
    } catch (e) {
      if (e instanceof HttpError) return ok({ error: e.message }, e.status);
      if (e instanceof ZodError) return ok({ error: e.issues[0]?.message ?? "Invalid input.", issues: e.issues }, 400);
      if (e instanceof DbNotConfiguredError) return ok({ error: "Database is not connected yet (MONGODB_URI missing)." }, 503);
      console.error(e);
      return ok({ error: "Something went wrong on the server. Please try again." }, 500);
    }
  };
}
