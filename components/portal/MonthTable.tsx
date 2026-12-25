import Link from "@/components/ui/SmartLink";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MonthDay, totalsOf } from "@/lib/server/attendance";
import { addMonths, formatDay, formatDuration, formatMonth, formatTime, monthKey } from "@/lib/time";
import { Pill, Table } from "./ui";
import { StatusPill } from "./StatusPill";

/** Month switcher: ‹ June 2026 › (no going past the current month). */
export function MonthNav({ month, href }: { month: string; href: (m: string) => string }) {
  const next = addMonths(month, 1);
  const canNext = next <= monthKey();
  return (
    <div className="flex items-center gap-1">
      <Link href={href(addMonths(month, -1))} className="grid size-10 place-items-center rounded-xl border border-line hover:border-brand" aria-label="Previous month">
        <ChevronLeft className="size-4" aria-hidden="true" />
      </Link>
      <span className="min-w-36 text-center text-sm font-semibold">{formatMonth(month)}</span>
      {canNext ? (
        <Link href={href(next)} className="grid size-10 place-items-center rounded-xl border border-line hover:border-brand" aria-label="Next month">
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className="grid size-10 place-items-center rounded-xl border border-line opacity-30" aria-hidden="true">
          <ChevronRight className="size-4" />
        </span>
      )}
    </div>
  );
}

export function MonthTotals({ totals }: { totals: ReturnType<typeof totalsOf> }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2 text-sm">
      <Pill tone="brand">Present: {totals.present}</Pill>
      <Pill tone="red">Absent: {totals.absent}</Pill>
      <Pill tone="muted">Sundays: {totals.off}</Pill>
      {totals.noCheckout ? <Pill tone="amber">No check-out: {totals.noCheckout}</Pill> : null}
      <Pill tone="accent">Hours: {formatDuration(totals.workedMs)}</Pill>
    </div>
  );
}

/** Day-by-day attendance for one month (future days hidden). */
export function MonthTable({ days, action }: { days: MonthDay[]; action?: (d: MonthDay) => React.ReactNode }) {
  const shown = days.filter((d) => d.status !== "upcoming").reverse();
  return (
    <Table label="Monthly attendance" head={["Date", "Status", "Check-in", "Check-out", "Hours", ...(action ? [""] : [])]}>
      {shown.map((d) => (
        <tr key={d.date} className={d.status === "off" ? "text-muted" : ""}>
          <td className="whitespace-nowrap">{formatDay(d.date)}</td>
          <td>
            <span className="flex flex-wrap items-center gap-1.5">
              <StatusPill status={d.status} />
              {d.record?.corrections.length ? (
                <span title={d.record.corrections.map((c) => `${c.by}: ${c.reason}`).join("\n")}>
                  <Pill tone="amber">Corrected</Pill>
                </span>
              ) : null}
            </span>
          </td>
          <td>{formatTime(d.record?.checkIn)}</td>
          <td>{formatTime(d.record?.checkOut)}</td>
          <td>{d.record?.checkOut ? formatDuration(d.record.workedMs) : "—"}</td>
          {action ? <td className="text-right">{action(d)}</td> : null}
        </tr>
      ))}
    </Table>
  );
}
