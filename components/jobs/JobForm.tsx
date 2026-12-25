"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Lock, Send } from "lucide-react";
import { api, fieldErrors } from "@/components/portal/api";
import { JOB_PICK, type JobPick } from "./PickLink";
import { EXPERIENCE, JOB_FIELDS, LOOKING_FOR, STUDENT } from "@/lib/jobs";
import { waLink } from "@/lib/site";

const input =
  "w-full rounded-xl border border-line bg-black/40 px-4 py-3 text-base text-text placeholder:text-muted/60 transition-colors focus:border-brand focus:outline-none aria-[invalid=true]:border-red-500/70";

function Row({ label, hint, error, optional, wide, children }: { label: string; hint?: string; error?: string; optional?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`grid content-start gap-1.5 text-sm font-medium ${wide ? "sm:col-span-2" : ""}`}>
      <span>
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </span>
      {children}
      {error ? <span className="text-xs font-normal text-red-400">{error}</span> : hint ? <span className="text-xs font-normal text-muted">{hint}</span> : null}
    </label>
  );
}

function Part({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-line pt-6">
      <legend className="float-left mb-4 flex w-full items-center gap-3 font-semibold">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand/15 text-sm text-brand">{n}</span>
        {title}
      </legend>
      <div className="clear-both grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

/** Job / internship request. Saved to the database and shown in the admin panel under "Job Applications". */
export function JobForm() {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [picked, setPicked] = useState("");

  // A card higher up the page was chosen: fill in that answer here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const pick = (e as CustomEvent<JobPick>).detail;
      for (const [name, value] of Object.entries(pick)) {
        const el = form.current?.querySelector<HTMLSelectElement>(`select[name="${name}"]`);
        if (el) el.value = value;
      }
      setPicked(pick.field ?? pick.lookingFor ?? "");
    };
    window.addEventListener(JOB_PICK, onPick);
    return () => window.removeEventListener(JOB_PICK, onPick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    setErrors({});
    try {
      await api("/api/jobs", "POST", { ...data, consent: data.consent === "on" });
      setState("sent");
    } catch (err) {
      const fields = fieldErrors(err);
      setErrors(fields);
      setError(err instanceof TypeError ? "No internet connection. Please check it and try again." : (err as Error).message);
      setState("idle");
      const first = Object.keys(fields)[0];
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  if (state === "sent") {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center" role="status">
        <CircleCheck className="size-12 text-brand" aria-hidden="true" />
        <h2 className="text-2xl font-bold">We have your details</h2>
        <p className="text-muted">Our team will contact you on your phone or WhatsApp to talk about suitable openings.</p>
        <a
          href={waLink("Hi Rank Up Digitaly, I just filled the job / internship form on your website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-sm font-semibold hover:border-brand hover:text-brand"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  const props = (name: string) => ({ name, className: input, "aria-invalid": errors[name] ? true : undefined });
  const select = (name: string, options: readonly string[]) => (
    <select {...props(name)} required defaultValue="">
      <option value="" disabled>
        Select…
      </option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <form ref={form} onSubmit={onSubmit} className="card grid gap-6 p-5 sm:p-8">
      <div>
        <h2 className="text-2xl font-bold">Send us your details</h2>
        <p className="mt-1 text-sm text-muted">3 short parts, about 2 minutes. Everything is needed unless it says optional.</p>
        <p role="status" className={picked ? "mt-4 flex items-center gap-2 rounded-xl bg-brand/10 px-4 py-3 text-sm text-brand" : ""}>
          {picked ? (
            <>
              <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
              <span>
                <strong>{picked}</strong> is selected in part 2. You can change it there.
              </span>
            </>
          ) : null}
        </p>
      </div>
      <Part n={1} title="About you">
        <Row label="Full name" error={errors.fullName}>
          <input {...props("fullName")} required minLength={2} maxLength={80} autoComplete="name" />
        </Row>
        <Row label="Mobile / WhatsApp number" hint="We will call or WhatsApp this number." error={errors.mobile}>
          <input {...props("mobile")} type="tel" inputMode="tel" required maxLength={16} autoComplete="tel" placeholder="10-digit number" />
        </Row>
        <Row label="Email" error={errors.email}>
          <input {...props("email")} type="email" required maxLength={120} autoComplete="email" />
        </Row>
        <Row label="City you live in" error={errors.city}>
          <input {...props("city")} required minLength={2} maxLength={60} autoComplete="address-level2" placeholder="e.g. Mohali" />
        </Row>
      </Part>
      <Part n={2} title="The work you want">
        <Row label="Job or internship?" hint="Not sure? Choose “Job or internship”." error={errors.lookingFor}>
          {select("lookingFor", LOOKING_FOR)}
        </Row>
        <Row label="Type of work" hint="Nothing fits? Choose “Other”." error={errors.field}>
          {select("field", JOB_FIELDS)}
        </Row>
      </Part>
      <Part n={3} title="Your study and skills">
        <Row label="Highest qualification" hint="Still studying? Write your current course." error={errors.qualification}>
          <input {...props("qualification")} required minLength={2} maxLength={120} placeholder="e.g. 12th, BCA, B.Com" />
        </Row>
        <Row label="Work experience" hint="Never worked before? Choose “Fresher”." error={errors.experience}>
          {select("experience", EXPERIENCE)}
        </Row>
        <Row label="Are you a Rank Up Digitaly student?" error={errors.student} wide>
          {select("student", STUDENT)}
        </Row>
        <Row label="Skills" hint="Software, tools or languages you can use." error={errors.skills} optional wide>
          <input {...props("skills")} maxLength={300} placeholder="e.g. HTML, React, Canva, Google Ads" />
        </Row>
        <Row label="Resume or portfolio link" hint="No resume yet? Leave this empty." error={errors.resumeUrl} optional wide>
          <input {...props("resumeUrl")} type="url" maxLength={500} placeholder="https:// Google Drive or LinkedIn link" />
        </Row>
        <Row label="Anything else we should know?" error={errors.message} optional wide>
          <textarea {...props("message")} rows={3} maxLength={1000} placeholder="e.g. I can start next month, I want work near Kharar" />
        </Row>
      </Part>
      {/* Hidden from people and screen readers; only bots fill it in. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex min-h-11 items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 accent-[var(--brand)]" />
        <span>Rank Up Digitaly may save these details and contact me by phone, WhatsApp or email about jobs and internships.</span>
      </label>
      {error ? (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-brand-ink transition-shadow hover:shadow-[0_0_32px_-4px_rgba(57,255,20,0.7)] disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send my details"}
        {state === "sending" ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
        <Lock className="size-3.5 shrink-0" aria-hidden="true" />
        Only our team can see your details.
      </p>
    </form>
  );
}
