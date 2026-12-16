import { ok, route } from "@/lib/server/api";
import { clearSessionCookie } from "@/lib/server/auth";

export const POST = route(null, async () => {
  await clearSessionCookie();
  return ok();
});
