import type { TeacherView } from "@/lib/server/teachers";
import { formatDay } from "@/lib/time";

/** Profile details as a definition list. Salary is shown only when asked (admin view). */
export function TeacherDetails({ t, showSalary }: { t: TeacherView; showSalary?: boolean }) {
  const rows: [string, string][] = [
    ["Teacher ID", t.teacherId],
    ["Full name", t.fullName],
    ["Father's name", t.fatherName],
    ["Mobile", t.mobile],
    ["Email", t.email],
    ["Address", t.address],
    ["Qualification", t.qualification],
    ["Subject / Department", t.department],
    ["Joining date", formatDay(t.joiningDate, { day: "numeric", month: "long", year: "numeric" })],
    ["Login username", t.username],
  ];
  if (showSalary) rows.push(["Monthly salary", t.salary != null ? `₹${t.salary.toLocaleString("en-IN")}` : "—"]);
  return (
    <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
      {rows.map(([k, v]) => (
        <div key={k} className={k === "Address" ? "sm:col-span-2" : ""}>
          <dt className="text-xs uppercase tracking-wide text-muted">{k}</dt>
          <dd className="mt-0.5 break-words">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
