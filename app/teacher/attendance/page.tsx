import Link from "@/components/ui/SmartLink";
import { CircleCheck } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { connectDb } from "@/lib/server/db";
import { recordView } from "@/lib/server/attendance";
import { Attendance } from "@/models/Attendance";
import { dayKey, formatDay, formatDuration, formatTime } from "@/lib/time";
import { Alert, btn, PageHeader, Panel } from "@/components/portal/ui";
import { MarkAttendance } from "@/components/portal/face/MarkAttendance";

export const metadata = { title: "Mark Attendance" };

export default async function MarkAttendancePage() {
  const user = await requireRole("teacher");
  const t = (await getTeacher(user.id))!;
  const today = dayKey();
  await connectDb();
  const raw = await Attendance.findOne({ teacher: user.id, date: today }).lean();
  const r = raw ? recordView(raw) : null;

  return (
    <>
      <PageHeader
        title="Mark Attendance"
        text={`${formatDay(today, { weekday: "long", day: "numeric", month: "long" })}${r?.checkIn ? ` · checked in at ${formatTime(r.checkIn)}` : ""}`}
      />
      {!t.faceRegistered ? (
        <Alert tone="amber">Your Face ID is not registered yet. Please ask the admin to register your face first.</Alert>
      ) : r?.checkOut ? (
        <Panel>
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <CircleCheck className="size-14 text-brand" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold">Attendance complete for today</h2>
            <p className="text-muted">
              Check-in {formatTime(r.checkIn)} · Check-out {formatTime(r.checkOut)} · {formatDuration(r.workedMs)}
            </p>
            <Link href="/teacher/history" className={`${btn.secondary} mt-2`}>View history</Link>
          </div>
        </Panel>
      ) : (
        <MarkAttendance action={r?.checkIn ? "check-out" : "check-in"} />
      )}
    </>
  );
}
