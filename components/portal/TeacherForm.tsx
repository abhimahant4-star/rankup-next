"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "@/components/ui/SmartLink";
import { useRouter } from "next/navigation";
import { Camera, CircleCheck, KeyRound, Save, ScanFace, Trash2, UserRound } from "lucide-react";
import { api, fieldErrors } from "./api";
import { Alert, btn, Field, inputCls, Panel } from "./ui";
import type { TeacherView } from "@/lib/server/teachers";

/** Resizes a picked image to at most 400×400 and returns it as a JPEG data URL (~30–60 KB). */
async function toJpeg(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 400 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

function makePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const a = crypto.getRandomValues(new Uint32Array(10));
  return Array.from(a, (n) => chars[n % chars.length]).join("") + "@" + (a[0] % 90 + 10);
}

const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/** Add or edit a teacher. */
export function TeacherForm({ teacher }: { teacher?: TeacherView }) {
  const router = useRouter();
  const editing = Boolean(teacher);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  // undefined = unchanged, null = removed, string = new photo
  const [photo, setPhoto] = useState<string | null | undefined>(undefined);
  const [password, setPassword] = useState("");
  const [created, setCreated] = useState<{ id: string; username: string; password: string; teacherId: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const preview = photo === undefined ? (teacher?.hasPhoto ? `/api/photo/${teacher.id}` : null) : photo;

  async function pickPhoto(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErrors((e) => ({ ...e, photo: "Please choose an image file." }));
    try {
      setPhoto(await toJpeg(file));
      setErrors((e) => {
        const next = { ...e };
        delete next.photo;
        return next;
      });
    } catch {
      setErrors((e) => ({ ...e, photo: "Could not read this image. Try a JPG or PNG." }));
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = {
      fullName: f.fullName,
      fatherName: f.fatherName,
      mobile: f.mobile,
      email: f.email,
      address: f.address,
      qualification: f.qualification,
      department: f.department,
      joiningDate: f.joiningDate,
      salary: f.salary ? Number(f.salary) : null,
      username: f.username,
      password,
      ...(photo !== undefined ? { photo } : {}),
    };
    setBusy(true);
    setError("");
    setErrors({});
    try {
      if (editing) {
        await api(`/api/admin/teachers/${teacher!.id}`, "PATCH", body);
        router.push(`/admin/teachers/${teacher!.id}?saved=1`);
        router.refresh();
      } else {
        const r = await api<{ teacher: TeacherView }>("/api/admin/teachers", "POST", body);
        setCreated({ id: r.teacher.id, username: r.teacher.username, password, teacherId: r.teacher.teacherId });
        window.scrollTo({ top: 0 });
      }
    } catch (err) {
      const fe = fieldErrors(err);
      setErrors(fe);
      setError(Object.keys(fe).length > 1 ? "Please fix the fields marked in red." : (err as Error).message);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setBusy(false);
    }
  }

  // Typing in a field clears its error.
  function clearError(name: string) {
    if (!errors[name]) return;
    setErrors((e) => {
      const next = { ...e };
      delete next[name];
      return next;
    });
  }

  if (created) {
    return (
      <Panel>
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <CircleCheck className="size-12 text-brand" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold">Teacher added: {created.teacherId}</h2>
          <p className="max-w-md text-sm text-muted">Share these login details with the teacher. The password is shown only now; you can set a new one later from Edit.</p>
          <dl className="mt-2 grid w-full max-w-sm gap-2 rounded-xl border border-line bg-black/40 p-4 text-left text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted">Login page</dt><dd className="font-mono">/login</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Username</dt><dd className="font-mono">{created.username}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted">Password</dt><dd className="font-mono">{created.password}</dd></div>
          </dl>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Link href={`/admin/face/${created.id}`} className={btn.primary}><ScanFace className="size-4" aria-hidden="true" /> Register face now</Link>
            <Link href={`/admin/teachers/${created.id}`} className={btn.secondary}>View profile</Link>
            <button type="button" className={btn.ghost} onClick={() => { setCreated(null); setPhoto(undefined); setPassword(""); }}>Add another</button>
          </div>
        </div>
      </Panel>
    );
  }

  const t = teacher;
  const inp = (name: string) => ({ name, "aria-invalid": Boolean(errors[name]), className: inputCls });

  return (
    <form onSubmit={onSubmit} onInput={(e) => clearError((e.target as HTMLInputElement).name)} noValidate className="grid gap-6">
      {error ? <Alert>{error}</Alert> : null}

      <Panel title="Personal details">
        <div className="grid gap-5 md:grid-cols-[160px_1fr]">
          <div className="flex flex-col items-center gap-3">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element -- local preview / private route
              <img src={preview} alt="Profile photo preview" className="size-32 rounded-2xl border border-line object-cover" />
            ) : (
              <span className="grid size-32 place-items-center rounded-2xl border border-dashed border-line-strong text-muted">
                <UserRound className="size-10" aria-hidden="true" />
              </span>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="sr-only" onChange={(e) => pickPhoto(e.target.files?.[0])} aria-label="Profile photo" />
            <div className="flex gap-2">
              <button type="button" className={`${btn.secondary} min-h-9 px-3 text-xs`} onClick={() => fileRef.current?.click()}>
                <Camera className="size-4" aria-hidden="true" /> {preview ? "Change" : "Upload photo"}
              </button>
              {preview ? (
                <button type="button" className={`${btn.ghost} min-h-9 px-2`} aria-label="Remove photo" onClick={() => setPhoto(null)}>
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            {errors.photo ? <p className="text-xs text-red-400">{errors.photo}</p> : null}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {t ? (
              <Field label="Teacher ID"><input value={t.teacherId} readOnly className={`${inputCls} opacity-70`} /></Field>
            ) : (
              <Field label="Teacher ID" hint="Generated automatically when you save."><input value="Auto-generated" readOnly className={`${inputCls} opacity-70`} /></Field>
            )}
            <Field label="Full name *" error={errors.fullName}><input {...inp("fullName")} defaultValue={t?.fullName} required autoComplete="off" /></Field>
            <Field label="Father's name *" error={errors.fatherName}><input {...inp("fatherName")} defaultValue={t?.fatherName} required autoComplete="off" /></Field>
            <Field label="Mobile number *" error={errors.mobile}><input {...inp("mobile")} defaultValue={t?.mobile} required inputMode="tel" placeholder="10-digit mobile" autoComplete="off" /></Field>
            <Field label="Email address *" error={errors.email} className="sm:col-span-2"><input {...inp("email")} type="email" defaultValue={t?.email} required autoComplete="off" /></Field>
            <Field label="Complete address *" error={errors.address} className="sm:col-span-2"><textarea {...inp("address")} defaultValue={t?.address} rows={2} required /></Field>
          </div>
        </div>
      </Panel>

      <Panel title="Job details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Qualification *" error={errors.qualification}><input {...inp("qualification")} defaultValue={t?.qualification} required placeholder="e.g. MCA, B.Tech" /></Field>
          <Field label="Subject / Department *" error={errors.department}><input {...inp("department")} defaultValue={t?.department} required placeholder="e.g. Digital Marketing" /></Field>
          <Field label="Joining date *" error={errors.joiningDate}><input {...inp("joiningDate")} type="date" defaultValue={t?.joiningDate ?? today()} required /></Field>
          <Field label="Monthly salary (₹, optional)" error={errors.salary}><input {...inp("salary")} type="number" min={0} step={1} defaultValue={t?.salary ?? ""} inputMode="numeric" /></Field>
        </div>
      </Panel>

      <Panel title="Login account">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Username / email *" error={errors.username} hint="The teacher signs in with this.">
            <input {...inp("username")} defaultValue={t?.username} required autoCapitalize="none" spellCheck={false} autoComplete="off" />
          </Field>
          <Field label={editing ? "New password" : "Password *"} error={errors.password} hint={editing ? "Leave empty to keep the current password. A new password logs the teacher out." : "At least 8 characters."}>
            <div className="flex gap-2">
              <input
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                className={`${inputCls} font-mono`}
                autoComplete="new-password"
                required={!editing}
              />
              <button type="button" className={`${btn.secondary} shrink-0 px-3`} onClick={() => setPassword(makePassword())} aria-label="Generate a password">
                <KeyRound className="size-4" aria-hidden="true" />
              </button>
            </div>
          </Field>
        </div>
      </Panel>

      <div className="flex flex-wrap justify-end gap-2">
        <Link href={editing ? `/admin/teachers/${t!.id}` : "/admin/teachers"} className={btn.ghost}>Cancel</Link>
        <button type="submit" disabled={busy} className={btn.primary}>
          <Save className="size-4" aria-hidden="true" />
          {busy ? "Saving…" : editing ? "Save changes" : "Add teacher"}
        </button>
      </div>
    </form>
  );
}
