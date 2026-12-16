"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { api, fieldErrors } from "./api";
import { Alert, btn, Field, inputCls, Panel } from "./ui";

function useSubmit(url: string, build: (f: FormData) => unknown, after?: () => void) {
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg(null);
    setErrors({});
    try {
      await api(url, "POST", build(new FormData(form)));
      form.reset();
      setMsg({ ok: true, text: "Saved." });
      after?.();
    } catch (err) {
      setErrors(fieldErrors(err));
      setMsg({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  }
  return { msg, errors, busy, onSubmit };
}

/** Change own password, and add another admin. */
export function AdminForms({ envManaged }: { envManaged?: boolean }) {
  const router = useRouter();
  const pw = useSubmit("/api/admin/settings/password", (f) => ({ current: f.get("current"), next: f.get("next") }));
  const add = useSubmit("/api/admin/settings/admins", (f) => ({ name: f.get("name"), email: f.get("email"), password: f.get("password") }), () => router.refresh());

  return (
    <div className="grid content-start gap-6">
      <Panel title="Change your password">
        {envManaged ? (
          <p className="text-sm text-muted">
            You are the main admin. Your password is set by <code className="text-text">ADMIN_PASSWORD</code> in the environment file (<code className="text-text">.env.local</code>, and Vercel&apos;s Environment Variables). Change it there and log in again.
          </p>
        ) : (
        <form onSubmit={pw.onSubmit} className="grid gap-4">
          {pw.msg ? <Alert tone={pw.msg.ok ? "brand" : "red"}>{pw.msg.text}</Alert> : null}
          <Field label="Current password" error={pw.errors.current}>
            <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
          </Field>
          <Field label="New password" error={pw.errors.next} hint="At least 8 characters. Your other devices will be logged out.">
            <input name="next" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
          </Field>
          <button disabled={pw.busy} className={`${btn.primary} w-fit`}>{pw.busy ? "Saving…" : "Change password"}</button>
        </form>
        )}
      </Panel>
      <Panel title="Add an admin">
        <form onSubmit={add.onSubmit} className="grid gap-4">
          {add.msg ? <Alert tone={add.msg.ok ? "brand" : "red"}>{add.msg.ok ? "Admin added." : add.msg.text}</Alert> : null}
          <Field label="Name" error={add.errors.name}><input name="name" required className={inputCls} /></Field>
          <Field label="Email (used to log in)" error={add.errors.email}><input name="email" type="email" required autoComplete="off" className={inputCls} /></Field>
          <Field label="Password" error={add.errors.password} hint="At least 8 characters."><input name="password" type="password" required minLength={8} autoComplete="new-password" className={inputCls} /></Field>
          <button disabled={add.busy} className={`${btn.primary} w-fit`}>{add.busy ? "Adding…" : "Add admin"}</button>
        </form>
      </Panel>
    </div>
  );
}
