"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Power, Trash2 } from "lucide-react";
import { api } from "./api";
import { btn } from "./ui";

/** Activate / deactivate and delete, with confirmation. */
export function TeacherActions({ id, name, status }: { id: string; name: string; status: "active" | "inactive" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function toggle() {
    const next = status === "active" ? "inactive" : "active";
    if (next === "inactive" && !confirm(`Deactivate ${name}? They will be logged out and cannot log in or mark attendance until you activate them again.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/teachers/${id}/status`, "POST", { status: next });
      router.refresh();
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (prompt(`This permanently deletes ${name}, their face template and ALL their attendance records. It cannot be undone.\n\nType DELETE to confirm.`) !== "DELETE") return;
    setBusy(true);
    try {
      await api(`/api/admin/teachers/${id}`, "DELETE");
      router.push("/admin/teachers");
      router.refresh();
    } catch (e) {
      alert((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={toggle} disabled={busy} className={btn.secondary}>
        <Power className="size-4" aria-hidden="true" /> {status === "active" ? "Deactivate" : "Activate"}
      </button>
      <button type="button" onClick={remove} disabled={busy} className={btn.danger}>
        <Trash2 className="size-4" aria-hidden="true" /> Delete
      </button>
    </>
  );
}
