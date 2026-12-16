"use client";

/** fetch() for the portal's JSON API. Throws an Error with the server's message on failure. */
export async function api<T = { ok: true }>(url: string, method = "GET", body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    // Session ended (logged out elsewhere, deactivated, password changed): full reload to the login page.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `/login?next=${encodeURIComponent(location.pathname)}`;
  }
  if (!res.ok) throw Object.assign(new Error(data.error ?? `Request failed (${res.status}).`), { issues: data.issues });
  return data as T;
}

/** Field errors from a 400 response's Zod issues, keyed by the first path segment. */
export function fieldErrors(e: unknown): Record<string, string> {
  const issues = (e as { issues?: { path: (string | number)[]; message: string }[] })?.issues ?? [];
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0])] ??= i.message;
  return out;
}
