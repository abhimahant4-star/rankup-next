import Link from "@/components/ui/SmartLink";
import { CalendarCheck, Clock, LogIn, LogOut, ScanFace, Timer } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { monthReport } from "@/lib/server/attendance";
import { dayKey, formatDay, formatDuration, formatTime, isOffDay, monthKey } from "@/lib/time";
import { Alert, Avatar, btn, PageHeader, Panel, StatCard } from "@/components/portal/ui";
import { StatusPill } from "@/components/portal/StatusPill";
import { MonthTable, MonthTotals } from "@/components/portal/MonthTable";
import { TeacherDetails } from "@/components/portal/TeacherDetails";

export const metadata = { title: "Teacher Dashboard" };

export default async function TeacherDashboard() {
  const user = await requireRole("teacher");
  const t = (await getTeacher(user.id))!;
  const today = dayKey();
  const { days, totals } = await monthReport(t, monthKey());
  const todayRow = days.find((d) => d.date === today)!;
  const r = todayRow.record;
  const canCheckIn = !r?.checkIn;
  const canCheckOut = Boolean(r?.checkIn && !r.checkOut);

  return (
    <>
      <PageHeader
        title={`Welcome, ${t.fullName.split(" ")[0]} 👋`}
        text={formatDay(today, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        actions={
          t.faceRegistered && (canCheckIn || canCheckOut) ? (
            <Link href="/teacher/attendance" className={btn.primary}>
              <ScanFace className="size-4" aria-hidden="true" /> {canCheckIn ? "Mark Attendance" : "Check Out"}
            </Link>
          ) : null
        }
      />

      {!t.faceRegistered ? (
        <div className="mb-4">
          <Alert tone="amber">Your Face ID is not registered yet. Please ask the admin to register your face before you can mark attendance.</Alert>
        </div>
      ) : null}
      {isOffDay(today) && !r ? (
        <div className="mb-4">
          <Alert tone="muted">Today is Sunday, the institute is closed.</Alert>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Today's status" value={<StatusPill status={todayRow.status} />} icon={<CalendarCheck className="size-6" aria-hidden="true" />} />
        <StatCard label="Check-in" value={formatTime(r?.checkIn)} tone="accent" icon={<LogIn className="size-6" aria-hidden="true" />} />
        <StatCard label="Check-out" value={formatTime(r?.checkOut)} tone="muted" icon={<LogOut className="size-6" aria-hidden="true" />} />
        <StatCard
          label="Working hours today"
          value={formatDuration(r?.workedMs ?? 0)}
          hint={r?.checkIn && !r.checkOut ? "Running, until you check out" : undefined}
          tone="amber"
          icon={<Timer className="size-6" aria-hidden="true" />}
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel title="This month" actions={<Link href="/teacher/history" className="inline-flex min-h-11 items-center text-sm text-brand hover:underline">Full history</Link>}>
          <MonthTotals totals={totals} />
          <MonthTable days={days} />
        </Panel>
        <Panel title="My profile" actions={<Link href="/teacher/profile" className="inline-flex min-h-11 items-center text-sm text-brand hover:underline">View</Link>}>
          <div className="mb-5 flex items-center gap-4">
            <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} size="size-16" />
            <div>
              <p className="font-semibold">{t.fullName}</p>
              <p className="text-sm text-muted">{t.teacherId} · {t.department}</p>
            </div>
          </div>
          <TeacherDetails t={t} />
          <p className="mt-5 flex items-center gap-2 text-xs text-muted">
            <Clock className="size-3.5" aria-hidden="true" /> Times are recorded by the server clock (India time).
          </p>
        </Panel>
      </div>
    </>
  );
}
