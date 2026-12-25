import Link from "@/components/ui/SmartLink";
import { notFound } from "next/navigation";
import { Pencil, ScanFace } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { monthReport } from "@/lib/server/attendance";
import { formatDay, monthKey } from "@/lib/time";
import { month as monthSchema } from "@/lib/validation";
import { Alert, Avatar, btn, Panel, Pill } from "@/components/portal/ui";
import { TeacherDetails } from "@/components/portal/TeacherDetails";
import { TeacherActions } from "@/components/portal/TeacherActions";
import { MonthNav, MonthTable, MonthTotals } from "@/components/portal/MonthTable";
import { CorrectButton } from "@/components/portal/CorrectButton";

export const metadata = { title: "Teacher Profile" };

export default async function TeacherProfile({ params, searchParams }: PageProps<"/admin/teachers/[id]">) {
  await requireRole("admin");
  const { id } = await params;
  const sp = await searchParams;
  const t = await getTeacher(id);
  if (!t) notFound();
  const month = monthSchema.safeParse(sp.month).success ? (sp.month as string) : monthKey();
  const { days, totals } = await monthReport(t, month);

  return (
    <>
      {sp.saved ? <div className="mb-4"><Alert tone="brand">Changes saved.</Alert></div> : null}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} size="size-20" />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">{t.fullName}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
            {t.teacherId} · {t.department}
            {t.status === "active" ? <Pill tone="brand">Active</Pill> : <Pill tone="muted">Inactive</Pill>}
            {t.faceRegistered ? <Pill tone="brand">Face ID registered</Pill> : <Pill tone="amber">Face ID not registered</Pill>}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/admin/teachers/${t.id}/edit`} className={btn.primary}>
            <Pencil className="size-4" aria-hidden="true" /> Edit
          </Link>
          <Link href={`/admin/face/${t.id}`} className={btn.secondary}>
            <ScanFace className="size-4" aria-hidden="true" /> {t.faceRegistered ? "Re-register face" : "Register face"}
          </Link>
          <TeacherActions id={t.id} name={t.fullName} status={t.status} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Panel title="Profile">
          <TeacherDetails t={t} showSalary />
          {t.faceRegisteredAt ? (
            <p className="mt-5 text-xs text-muted">Face registered on {formatDay(t.faceRegisteredAt.slice(0, 10), { day: "numeric", month: "short", year: "numeric" })}</p>
          ) : null}
        </Panel>
        <Panel title="Attendance" actions={<MonthNav month={month} href={(m) => `/admin/teachers/${t.id}?month=${m}`} />}>
          <MonthTotals totals={totals} />
          <MonthTable
            days={days}
            action={(d) =>
              d.status === "off" && !d.record ? null : (
                <CorrectButton teacherId={t.id} teacherName={t.fullName} date={d.date} checkIn={d.record?.checkIn ?? null} checkOut={d.record?.checkOut ?? null} />
              )
            }
          />
        </Panel>
      </div>
    </>
  );
}
