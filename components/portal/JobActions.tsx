"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import { JOB_STATUS, JOB_STATUS_LABEL, type JobStatus } from "@/lib/jobs";
import { api } from "./api";
import { Alert, btn, Field, inputCls } from "./ui";

/** Status, private notes and delete for one job application. */
export function JobActions({ id, name, status, notes }: { id: string; name: string; status: JobStatus; notes: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      await api(`/api/admin/jobs/${id}`, "PATCH", data);
      setSaved(true);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!confirm(`Delete ${name}'s application? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/jobs/${id}`, "DELETE");
      router.push("/admin/jobs");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} onChange={() => setSaved(false)} className="grid gap-4">
      <Field label="Status">
        <select name="status" defaultValue={status} className={inputCls}>
          {JOB_STATUS.map((s) => (
            <option key={s} value={s}>
              {JOB_STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Notes" hint="Only admins can see these.">
        <textarea name="notes" defaultValue={notes} rows={5} maxLength={2000} placeholder="e.g. Called on Monday, sent resume to a company" className={inputCls} />
      </Field>
      {error ? <Alert>{error}</Alert> : null}
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={busy} className={btn.primary}>
          <Save className="size-4" aria-hidden="true" /> Save
        </button>
        <button type="button" onClick={remove} disabled={busy} className={btn.danger}>
          <Trash2 className="size-4" aria-hidden="true" /> Delete
        </button>
        <span role="status" className="text-sm text-brand">
          {saved ? "Saved" : ""}
        </span>
      </div>
    </form>
  );
}
