import Link from "@/components/ui/SmartLink";
import { Briefcase, CalendarDays, LogOut as CheckOutIcon, ScanFace, UserCheck, UserPlus, Users, UserX } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { dayReport, isPresent } from "@/lib/server/attendance";
import { newApplicationCount } from "@/lib/server/jobs";
import { dayKey, formatDay, formatDuration, formatTime, isOffDay } from "@/lib/time";
import { Avatar, btn, Empty, PageHeader, Panel, StatCard, Table } from "@/components/portal/ui";
import { StatusPill } from "@/components/portal/StatusPill";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const admin = await requireRole("admin");
  const today = dayKey();
  const [rows, newJobs] = await Promise.all([dayReport(today), newApplicationCount()]);
  const active = rows.filter((r) => r.teacher.status === "active");
  const present = rows.filter((r) => isPresent(r.status));
  const checkedOut = rows.filter((r) => r.status === "present");
  const notIn = rows.filter((r) => r.status === "pending");
  const noFace = active.filter((r) => !r.teacher.faceRegistered);
  const off = isOffDay(today);

  return (
    <>
      <PageHeader
        title={`Welcome, ${admin.name.split(" ")[0]}`}
        text={`${formatDay(today, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}${off ? " · Sunday, institute closed" : ""}`}
        actions={
          <>
            <Link href="/admin/teachers/new" className={btn.primary}>
              <UserPlus className="size-4" aria-hidden="true" /> Add Teacher
            </Link>
            <Link href="/admin/attendance" className={btn.secondary}>
              <CalendarDays className="size-4" aria-hidden="true" /> Attendance
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active teachers" value={active.length} icon={<Users className="size-6" aria-hidden="true" />} />
        <StatCard label="Present today" value={present.length} tone="accent" icon={<UserCheck className="size-6" aria-hidden="true" />} />
        <StatCard label="Not checked in" value={off ? "—" : notIn.length} tone="red" hint={off ? "Sunday off" : undefined} icon={<UserX className="size-6" aria-hidden="true" />} />
        <StatCard label="Checked out" value={checkedOut.length} tone="muted" icon={<CheckOutIcon className="size-6" aria-hidden="true" />} />
      </div>

      {newJobs ? (
        <Link href="/admin/jobs?status=new" className="mt-4 flex items-center gap-3 rounded-2xl border border-line-strong bg-brand/5 px-5 py-4 text-sm hover:border-brand">
          <Briefcase className="size-5 shrink-0 text-brand" aria-hidden="true" />
          <span>
            <strong>{newJobs}</strong> new job application{newJobs > 1 ? "s" : ""} to contact. View now →
          </span>
        </Link>
      ) : null}

      {noFace.length ? (
        <Link href="/admin/face" className="mt-4 flex items-center gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/5 px-5 py-4 text-sm hover:border-amber-400/60">
          <ScanFace className="size-5 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            <strong>{noFace.length}</strong> active teacher{noFace.length > 1 ? "s have" : " has"} no face registered and cannot mark attendance yet. Register now →
          </span>
        </Link>
      ) : null}

      <Panel title="Today's attendance" className="mt-6" actions={<Link href="/admin/attendance" className="inline-flex min-h-11 items-center text-sm text-brand hover:underline">Full report</Link>}>
        {rows.length ? (
          <Table label="Today's attendance" head={["Teacher", "Status", "Check-in", "Check-out", "Hours"]}>
            {rows.map(({ teacher: t, record: r, status }) => (
              <tr key={t.id}>
                <td>
                  <Link href={`/admin/teachers/${t.id}`} className="flex items-center gap-3 hover:text-brand">
                    <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} size="size-9" />
                    <span>
                      <span className="block font-medium">{t.fullName}</span>
                      <span className="text-xs text-muted">{t.teacherId} · {t.department}</span>
                    </span>
                  </Link>
                </td>
                <td><StatusPill status={status} /></td>
                <td>{formatTime(r?.checkIn)}</td>
                <td>{formatTime(r?.checkOut)}</td>
                <td>{formatDuration(r?.workedMs ?? 0)}</td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty
            icon={<Users className="size-6" aria-hidden="true" />}
            title="No teachers yet"
            text="Add your first teacher to start taking attendance."
            action={<Link href="/admin/teachers/new" className={btn.primary}>Add Teacher</Link>}
          />
        )}
      </Panel>
    </>
  );
}
