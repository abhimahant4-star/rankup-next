"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { api } from "@/components/portal/api";
import { Alert, btn, Field, inputCls } from "@/components/portal/ui";

export function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const r = await api<{ role: string; redirect: string }>("/api/auth/login", "POST", {
        username: f.get("username"),
        password: f.get("password"),
      });
      // Go to the page they asked for only if it belongs to their role.
      window.location.assign(next.startsWith(r.redirect) ? next : r.redirect);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      {error ? <Alert>{error}</Alert> : null}
      <Field label="Username or email">
        <input name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false} className={inputCls} />
      </Field>
      <Field label="Password">
        <div className="relative">
          <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" className={`${inputCls} pr-12`} />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted hover:text-text"
          >
            {show ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </Field>
      <button type="submit" disabled={busy} className={`${btn.primary} mt-2 w-full`}>
        <LogIn className="size-4" aria-hidden="true" />
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
