import { requireRole } from "@/lib/server/auth";
import { connectDb } from "@/lib/server/db";
import { Admin } from "@/models/Admin";
import { formatDay } from "@/lib/time";
import { MATCH_DISTANCE } from "@/lib/liveness";
import { PageHeader, Panel, Table } from "@/components/portal/ui";
import { AdminForms } from "@/components/portal/AdminForms";
import { isEnvAdmin } from "@/lib/server/envAdmin";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const me = await requireRole("admin");
  await connectDb();
  const admins = await Admin.find().sort({ createdAt: 1 }).lean();
  return (
    <>
      <PageHeader title="Settings" text="Your password and admin accounts." />
      <div className="grid gap-6 xl:grid-cols-2">
        <AdminForms envManaged={isEnvAdmin(me.email)} />
        <Panel title="Admin accounts">
          <Table label="Admins" head={["Name", "Email", "Added"]}>
            {admins.map((a) => (
              <tr key={String(a._id)}>
                <td>
                  {a.name}
                  {String(a._id) === me.id ? <span className="ml-2 text-xs text-brand">(you)</span> : null}
                  {isEnvAdmin(a.email) ? <span className="ml-2 text-xs text-muted">(main, from env)</span> : null}
                </td>
                <td>{a.email}</td>
                <td>{a.createdAt ? formatDay(new Date(a.createdAt).toISOString().slice(0, 10), { day: "numeric", month: "short", year: "numeric" }) : "—"}</td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Attendance rules" className="xl:col-span-2">
          <ul className="grid list-disc gap-1.5 pl-5 text-sm text-muted">
            <li>One check-in and one check-out per teacher per day, using the server&apos;s clock in India time.</li>
            <li>Each scan asks for a small head turn, so a still photo does not work. The face must also match the registered face.</li>
            <li>A face matches when its distance to the registered template is below {MATCH_DISTANCE} in at least 80% of camera frames.</li>
            <li>Sunday is treated as a holiday in reports. Admin corrections always need a reason.</li>
          </ul>
        </Panel>
      </div>
    </>
  );
}
