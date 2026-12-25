"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Trash2 } from "lucide-react";
import { api } from "./api";
import { btn } from "./ui";

/** Deletes one job application after asking. `icon` is the small button used in the list, which stays on the list. */
export function JobDelete({ id, name, icon = false }: { id: string; name: string; icon?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function remove() {
    if (!confirm(`Delete ${name}'s application? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await api(`/api/admin/jobs/${id}`, "DELETE");
      if (icon) router.refresh();
      else router.push("/admin/jobs");
    } catch (err) {
      alert((err as Error).message);
      setBusy(false);
    }
  }

  const Icon = busy ? LoaderCircle : Trash2;
  return (
    <button
      type="button"
      onClick={remove}
      disabled={busy}
      aria-label={icon ? `Delete ${name}` : undefined}
      className={icon ? "grid size-11 shrink-0 place-items-center rounded-xl border border-red-500/40 text-red-400 hover:bg-red-500/10 disabled:opacity-60" : btn.danger}
    >
      <Icon className={`size-4 ${busy ? "animate-spin" : ""}`} aria-hidden="true" />
      {icon ? null : "Delete"}
    </button>
  );
}
