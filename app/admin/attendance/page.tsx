import Link from "@/components/ui/SmartLink";
import { CalendarDays, UserCheck, UserX, Users } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { listTeachers } from "@/lib/server/teachers";
import { dayReport, isPresent, monthReport, monthSummary } from "@/lib/server/attendance";
import { dayKey, formatDay, formatDuration, formatMonth, formatTime, isOffDay, monthKey } from "@/lib/time";
import { day as daySchema, month as monthSchema } from "@/lib/validation";
import { Avatar, btn, Empty, inputCls, PageHeader, Panel, Pill, StatCard, Table } from "@/components/portal/ui";
import { StatusPill } from "@/components/portal/StatusPill";
import { MonthNav, MonthTable, MonthTotals } from "@/components/portal/MonthTable";
import { CorrectButton } from "@/components/portal/CorrectButton";

export const metadata = { title: "Attendance" };

export default async function AttendancePage({ searchParams }: PageProps<"/admin/attendance">) {
  await requireRole("admin");
  const sp = await searchParams;
  const view = sp.view === "month" ? "month" : "day";
  const today = dayKey();
  const date = daySchema.safeParse(sp.date).success && (sp.date as string) <= today ? (sp.date as string) : today;
  const month = monthSchema.safeParse(sp.month).success && (sp.month as string) <= monthKey() ? (sp.month as string) : monthKey();
  const teachers = await listTeachers();
  const teacherId = typeof sp.teacher === "string" && teachers.some((t) => t.id === sp.teacher) ? sp.teacher : "";
  const teacher = teachers.find((t) => t.id === teacherId);

  const tab = (v: string, label: string) => (
    <Link
      href={`/admin/attendance?view=${v}${teacherId ? `&teacher=${teacherId}` : ""}`}
      aria-current={view === v ? "page" : undefined}
      className="rounded-lg px-4 py-2 text-sm font-semibold text-muted aria-[current=page]:bg-brand aria-[current=page]:text-brand-ink"
    >
      {label}
    </Link>
  );

  const filters = (
    <form className="mb-5 flex flex-wrap items-end gap-2">
      <input type="hidden" name="view" value={view} />
      {view === "day" ? (
        <label className="grid gap-1 text-xs text-muted">
          Date
          <input type="date" name="date" defaultValue={date} max={today} className={inputCls} />
        </label>
      ) : (
        <label className="grid gap-1 text-xs text-muted">
          Month
          <input type="month" name="month" defaultValue={month} max={monthKey()} className={inputCls} />
        </label>
      )}
      <label className="grid gap-1 text-xs text-muted">
        Teacher
        <select name="teacher" defaultValue={teacherId} className={inputCls}>
          <option value="">All teachers</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.fullName} ({t.teacherId}){t.status === "inactive" ? " · inactive" : ""}
            </option>
          ))}
        </select>
      </label>
      <button className={btn.secondary}>Apply</button>
    </form>
  );

  const who = (t: { id: string; fullName: string; teacherId: string; hasPhoto: boolean }) => (
    <Link href={`/admin/teachers/${t.id}`} className="flex items-center gap-3 hover:text-brand">
      <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} size="size-9" />
      <span>
        <span className="block font-medium">{t.fullName}</span>
        <span className="text-xs text-muted">{t.teacherId}</span>
      </span>
    </Link>
  );

  let body: React.ReactNode;
  if (view === "day") {
    const rows = await dayReport(date, teacherId || undefined);
    const present = rows.filter((r) => isPresent(r.status)).length;
    const absent = rows.filter((r) => r.status === "absent" || r.status === "pending").length;
    body = (
      <>
        {!teacherId ? (
          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <StatCard label="Teachers" value={rows.length} icon={<Users className="size-6" aria-hidden="true" />} tone="muted" />
            <StatCard label="Present" value={present} icon={<UserCheck className="size-6" aria-hidden="true" />} />
            <StatCard label={date === today ? "Not checked in" : "Absent"} value={isOffDay(date) ? "—" : absent} hint={isOffDay(date) ? "Sunday off" : undefined} icon={<UserX className="size-6" aria-hidden="true" />} tone="red" />
          </div>
        ) : null}
        <Panel title={formatDay(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}>
          {filters}
          {rows.length ? (
            <Table label="Attendance for the day" head={["Teacher", "Status", "Check-in", "Check-out", "Hours", ""]}>
              {rows.map(({ teacher: t, record: r, status }) => (
                <tr key={t.id}>
                  <td>{who(t)}</td>
                  <td>
                    <span className="flex flex-wrap gap-1.5">
                      <StatusPill status={status} />
                      {r?.corrections.length ? (
                        <span title={r.corrections.map((c) => `${c.by}: ${c.reason}`).join("\n")}>
                          <Pill tone="amber">Corrected</Pill>
                        </span>
                      ) : null}
                    </span>
                  </td>
                  <td>
                    {formatTime(r?.checkIn)}
                    {r?.checkInMethod === "manual" ? <span className="ml-1 text-xs text-muted">(manual)</span> : null}
                  </td>
                  <td>
                    {formatTime(r?.checkOut)}
                    {r?.checkOutMethod === "manual" ? <span className="ml-1 text-xs text-muted">(manual)</span> : null}
                  </td>
                  <td>{formatDuration(r?.workedMs ?? 0)}</td>
                  <td className="text-right">
                    <CorrectButton teacherId={t.id} teacherName={t.fullName} date={date} checkIn={r?.checkIn ?? null} checkOut={r?.checkOut ?? null} />
                  </td>
                </tr>
              ))}
            </Table>
          ) : (
            <Empty icon={<CalendarDays className="size-6" aria-hidden="true" />} title="No teachers for this day" />
          )}
        </Panel>
      </>
    );
  } else if (teacher) {
    const { days, totals } = await monthReport(teacher, month);
    body = (
      <Panel title={`${teacher.fullName} · ${formatMonth(month)}`} actions={<MonthNav month={month} href={(m) => `/admin/attendance?view=month&month=${m}&teacher=${teacher.id}`} />}>
        {filters}
        <MonthTotals totals={totals} />
        <MonthTable
          days={days}
          action={(d) =>
            d.status === "off" && !d.record ? null : (
              <CorrectButton teacherId={teacher.id} teacherName={teacher.fullName} date={d.date} checkIn={d.record?.checkIn ?? null} checkOut={d.record?.checkOut ?? null} />
            )
          }
        />
      </Panel>
    );
  } else {
    const rows = await monthSummary(month);
    body = (
      <Panel title={`Monthly report · ${formatMonth(month)}`} actions={<MonthNav month={month} href={(m) => `/admin/attendance?view=month&month=${m}`} />}>
        {filters}
        {rows.length ? (
          <Table label="Monthly attendance summary" head={["Teacher", "Present", "Absent", "No check-out", "Total hours", ""]}>
            {rows.map(({ teacher: t, totals }) => (
              <tr key={t.id}>
                <td>{who(t)}</td>
                <td><Pill tone="brand">{totals.present}</Pill></td>
                <td><Pill tone="red">{totals.absent}</Pill></td>
                <td>{totals.noCheckout ? <Pill tone="amber">{totals.noCheckout}</Pill> : "—"}</td>
                <td>{formatDuration(totals.workedMs)}</td>
                <td className="text-right">
                  <Link href={`/admin/attendance?view=month&month=${month}&teacher=${t.id}`} className="text-sm text-brand hover:underline">
                    Day by day
                  </Link>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty icon={<Users className="size-6" aria-hidden="true" />} title="No teachers yet" />
        )}
      </Panel>
    );
  }

  return (
    <>
      <PageHeader
        title="Attendance"
        text="Check-in and check-out times are server times (India). Corrections keep a reason and who made them."
        actions={
          <div className="flex rounded-xl border border-line p-1">
            {tab("day", "Daily")}
            {tab("month", "Monthly")}
          </div>
        }
      />
      {body}
    </>
  );
}
