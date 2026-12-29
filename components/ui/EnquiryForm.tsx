"use client";

import { useState, type FormEvent } from "react";
import { Send, Lock, CircleCheck } from "lucide-react";
import { SITE } from "@/lib/site";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea"; required?: boolean };
type Select = { name: string; label: string; options: string[] };

const HINTS: Record<string, string> = {
  name: "Your name",
  phone: "10-digit number",
  email: "name@gmail.com",
  business: "Business name",
  message: "Course, timing or fees you want to ask about",
  goal: "Tell us what you want to achieve",
};

/**
 * Enquiry form. The old site's forms had no backend, so submissions open WhatsApp with the details
 * pre-filled — the team's existing enquiry channel.
 */
export function EnquiryForm({
  title,
  text,
  fields,
  selects = [],
  consent,
  submit,
  secure,
  successTitle = "Thank You!",
  successText = "Our team will contact you shortly.",
  context,
}: {
  title?: string;
  text?: string;
  fields: Field[];
  selects?: Select[];
  consent?: string;
  submit: string;
  secure?: string;
  successTitle?: string;
  successText?: string;
  context: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [`New enquiry — ${context}`];
    for (const f of [...fields, ...selects]) {
      const v = String(data.get(f.name) ?? "").trim();
      if (v) lines.push(`${f.label}: ${v}`);
    }
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center" role="status">
        <CircleCheck className="size-12 text-brand" aria-hidden="true" />
        <h3 className="text-2xl font-bold">{successTitle}</h3>
        <p className="text-muted">{successText}</p>
        <button type="button" onClick={() => setSent(false)} className="mt-2 min-h-11 rounded-full border border-line-strong px-5 text-sm font-semibold hover:border-brand hover:text-brand">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-5 p-5 sm:p-8">
      {title ? (
        <div className="mb-1">
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <Send className="size-5 text-brand" aria-hidden="true" />
            {title}
          </h3>
          {text ? <p className="mt-1 text-sm text-muted">{text}</p> : null}
        </div>
      ) : null}
      {fields.map((f) => (
        <label key={f.name} className="grid gap-2 text-[15px] font-medium">
          <span>
            {f.label}
            {f.required ? null : <span className="font-normal text-muted"> (optional)</span>}
          </span>
          {f.type === "textarea" ? (
            <textarea name={f.name} rows={4} required={f.required} placeholder={HINTS[f.name]} className="field" />
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              inputMode={f.type === "tel" ? "tel" : f.type === "email" ? "email" : undefined}
              autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : f.name === "business" ? "organization" : undefined}
              placeholder={HINTS[f.name]}
              className="field"
            />
          )}
        </label>
      ))}
      {selects.map((s) => (
        <label key={s.name} className="grid min-w-0 gap-2 text-[15px] font-medium">
          {s.label}
          <select name={s.name} className="field" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {s.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      ))}
      {consent ? (
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-[var(--brand)]" />
          {consent}
        </label>
      ) : null}
      <button type="submit" className="mt-1 inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink transition-shadow hover:shadow-[0_0_32px_-4px_rgba(57,255,20,0.7)]">
        {submit}
        <Send className="size-4" aria-hidden="true" />
      </button>
      {secure ? (
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
          <Lock className="size-3.5" aria-hidden="true" />
          {secure}
        </p>
      ) : null}
    </form>
  );
}
