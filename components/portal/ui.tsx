import type { ReactNode } from "react";
import { CircleAlert } from "lucide-react";

/** Small building blocks shared by the admin and teacher dashboards. */

export function PageHeader({ title, text, actions }: { title: string; text?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>
        {text ? <p className="mt-1 text-sm text-muted">{text}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  );
}

export function Panel({ title, actions, children, className = "" }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-line bg-surface/80 ${className}`}>
      {title ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h2 className="font-semibold">{title}</h2>
          {actions}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </section>
  );
}

const TONES = {
  brand: "text-brand bg-brand/10",
  accent: "text-accent bg-accent/10",
  red: "text-red-400 bg-red-500/10",
  amber: "text-amber-300 bg-amber-400/10",
  muted: "text-muted bg-white/5",
};
export type Tone = keyof typeof TONES;

export function StatCard({ label, value, icon, tone = "brand", hint }: { label: string; value: ReactNode; icon: ReactNode; tone?: Tone; hint?: ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface/80 p-5">
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${TONES[tone]}`}>{icon}</span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="font-display text-2xl font-bold">{value}</p>
        {hint ? <p className="text-xs text-muted">{hint}</p> : null}
      </div>
    </div>
  );
}

export function Pill({ tone = "muted", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${TONES[tone]}`}>{children}</span>;
}

export function Alert({ tone = "red", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <div role="alert" className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${TONES[tone]}`}>
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}

export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-white/5 text-muted">{icon}</span>
      <p className="mt-2 font-semibold">{title}</p>
      {text ? <p className="max-w-sm text-sm text-muted">{text}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}

/** Scrollable table wrapper; tables stay readable on phones by scrolling sideways. */
export function Table({ head, children, label }: { head: string[]; children: ReactNode; label: string }) {
  return (
    <div className="-mx-5 overflow-x-auto px-5">
      <table className="w-full min-w-[640px] text-left text-sm" aria-label={label}>
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 py-3 font-semibold first:pl-0 last:pr-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line [&_td]:px-3 [&_td]:py-3 [&_td:first-child]:pl-0 [&_td:last-child]:pr-0">{children}</tbody>
      </table>
    </div>
  );
}

export const btn = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-brand-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",
  secondary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line-strong px-4 text-sm font-semibold transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-50",
  danger:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-red-500/40 px-4 text-sm font-semibold text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50",
  ghost: "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold text-muted transition hover:bg-white/5 hover:text-text",
};

export const inputCls =
  "w-full rounded-xl border border-line bg-black/40 px-3.5 py-2.5 text-sm text-text placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none aria-[invalid=true]:border-red-500/70";

export function Field({ label, error, hint, children, className = "" }: { label: string; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`grid content-start gap-1.5 text-sm font-medium ${className}`}>
      {label}
      {children}
      {error ? <span className="text-xs font-normal text-red-400">{error}</span> : hint ? <span className="text-xs font-normal text-muted">{hint}</span> : null}
    </label>
  );
}

/** Teacher photo or initials. */
export function Avatar({ id, name, hasPhoto, size = "size-10" }: { id: string; name: string; hasPhoto?: boolean; size?: string }) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return hasPhoto ? (
    // eslint-disable-next-line @next/next/no-img-element -- private, auth-checked image route
    <img src={`/api/photo/${id}`} alt="" className={`${size} shrink-0 rounded-full border border-line object-cover`} />
  ) : (
    <span className={`${size} grid shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-bold text-brand`} aria-hidden="true">
      {initials}
    </span>
  );
}

/** Shown at once when a dashboard page is opened, while its data loads. */
export function PageLoading() {
  return (
    <div role="status" className="grid animate-pulse gap-5">
      <span className="sr-only">Loading</span>
      <div className="h-9 w-56 rounded-lg bg-surface-2" />
      <div className="h-28 rounded-2xl bg-surface-2" />
      <div className="h-72 rounded-2xl bg-surface-2" />
    </div>
  );
}
