import { Pill, type Tone } from "./ui";
import type { DayStatus } from "@/lib/server/attendance";

export const STATUS: Record<DayStatus, { label: string; tone: Tone }> = {
  present: { label: "Present", tone: "brand" },
  working: { label: "Checked in", tone: "accent" },
  "no-checkout": { label: "No check-out", tone: "amber" },
  pending: { label: "Not checked in", tone: "amber" },
  absent: { label: "Absent", tone: "red" },
  off: { label: "Sunday off", tone: "muted" },
  upcoming: { label: "—", tone: "muted" },
  "not-joined": { label: "Not joined", tone: "muted" },
};

export function StatusPill({ status }: { status: DayStatus }) {
  const s = STATUS[status];
  return <Pill tone={s.tone}>{s.label}</Pill>;
}
