"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { PencilLine, X } from "lucide-react";
import { api, fieldErrors } from "./api";
import { Alert, btn, Field, inputCls } from "./ui";
import { formatDay, timeInput } from "@/lib/time";

/** "Correct" link that opens a dialog to set or clear one day's times, with a required reason. */
export function CorrectButton({
  teacherId,
  teacherName,
  date,
  checkIn,
  checkOut,
}: {
  teacherId: string;
  teacherName: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  async function save(e: FormEvent<HTMLFormElement>, clear = false) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    setErrors({});
    try {
      await api("/api/admin/attendance", "PATCH", {
        teacherId,
        date,
        checkIn: clear ? "" : f.get("checkIn"),
        checkOut: clear ? "" : f.get("checkOut"),
        reason: f.get("reason"),
      });
      ref.current?.close();
      router.refresh();
    } catch (err) {
      setErrors(fieldErrors(err));
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-sm text-brand hover:bg-brand/10">
        <PencilLine className="size-4" aria-hidden="true" /> Correct
      </button>
      <dialog
        ref={ref}
        aria-label={`Correct attendance for ${teacherName}`}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line-strong bg-surface p-0 text-left text-text backdrop:bg-black/70"
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      >
        <form onSubmit={(e) => save(e)} className="grid gap-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Correct attendance</h2>
              <p className="text-sm text-muted">
                {teacherName} · {formatDay(date)}
              </p>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid size-10 place-items-center rounded-lg hover:bg-white/5">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {error ? <Alert>{error}</Alert> : null}
          <div className="grid grid-cols-2 gap-3">
            <Field label="Check-in" error={errors.checkIn}>
              <input type="time" name="checkIn" defaultValue={timeInput(checkIn)} className={inputCls} />
            </Field>
            <Field label="Check-out" error={errors.checkOut}>
              <input type="time" name="checkOut" defaultValue={timeInput(checkOut)} className={inputCls} />
            </Field>
          </div>
          <Field label="Reason *" error={errors.reason} hint="Saved with the record, with your name and the time.">
            <textarea name="reason" required rows={2} className={inputCls} placeholder="e.g. Camera was not working, confirmed by office" />
          </Field>
          <div className="flex flex-wrap justify-between gap-2">
            {checkIn ? (
              <button
                type="button"
                disabled={busy}
                className={btn.danger}
                onClick={(e) => {
                  const form = e.currentTarget.form!;
                  if (!form.reason.value.trim()) return form.reportValidity();
                  if (confirm("Mark this day as absent (clear both times)?")) save({ preventDefault() {}, currentTarget: form } as unknown as FormEvent<HTMLFormElement>, true);
                }}
              >
                Mark absent
              </button>
            ) : (
              <span />
            )}
            <button type="submit" disabled={busy} className={btn.primary}>
              {busy ? "Saving…" : "Save correction"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
