import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { monthReport } from "@/lib/server/attendance";
import { monthKey } from "@/lib/time";
import { month as monthSchema } from "@/lib/validation";
import { PageHeader, Panel } from "@/components/portal/ui";
import { MonthNav, MonthTable, MonthTotals } from "@/components/portal/MonthTable";

export const metadata = { title: "Attendance History" };

export default async function History({ searchParams }: PageProps<"/teacher/history">) {
  const user = await requireRole("teacher");
  const t = (await getTeacher(user.id))!;
  const sp = await searchParams;
  const month = monthSchema.safeParse(sp.month).success && (sp.month as string) <= monthKey() ? (sp.month as string) : monthKey();
  const { days, totals } = await monthReport(t, month);
  return (
    <>
      <PageHeader title="Attendance History" text="Your own attendance, month by month." />
      <Panel title="Monthly record" actions={<MonthNav month={month} href={(m) => `/teacher/history?month=${m}`} />}>
        <MonthTotals totals={totals} />
        <MonthTable days={days} />
      </Panel>
    </>
  );
}
