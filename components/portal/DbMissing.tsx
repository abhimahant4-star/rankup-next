import { Database } from "lucide-react";

/** Shown instead of the portal while MONGODB_URI is not configured. */
export function DbMissing() {
  return (
    <div className="portal grid min-h-dvh place-items-center px-4">
      <div className="max-w-md rounded-2xl border border-line bg-surface p-8 text-center">
        <Database className="mx-auto size-10 text-amber-300" aria-hidden="true" />
        <h1 className="mt-4 font-display text-2xl font-bold">Database not connected</h1>
        <p className="mt-2 text-sm text-muted">
          Add <code className="text-text">MONGODB_URI</code> to <code className="text-text">.env.local</code> (and to the Vercel project&apos;s Environment
          Variables), then restart the server.
        </p>
      </div>
    </div>
  );
}
