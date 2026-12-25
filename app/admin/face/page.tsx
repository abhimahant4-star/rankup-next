import Link from "@/components/ui/SmartLink";
import { ScanFace, Users } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { listTeachers } from "@/lib/server/teachers";
import { formatDay } from "@/lib/time";
import { Avatar, btn, Empty, PageHeader, Panel, Pill, Table } from "@/components/portal/ui";

export const metadata = { title: "Face Registration" };

export default async function FacePage() {
  await requireRole("admin");
  const teachers = await listTeachers({ status: "active" });
  const pending = teachers.filter((t) => !t.faceRegistered).length;
  return (
    <>
      <PageHeader title="Face Registration" text={pending ? `${pending} active teacher${pending > 1 ? "s" : ""} still need a face registered.` : "Every active teacher has a face registered."} />
      <Panel>
        {teachers.length ? (
          <Table label="Face registration" head={["Teacher", "Face ID", "Registered on", ""]}>
            {teachers.map((t) => (
              <tr key={t.id}>
                <td>
                  <span className="flex items-center gap-3">
                    <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} />
                    <span>
                      <span className="block font-medium">{t.fullName}</span>
                      <span className="text-xs text-muted">{t.teacherId} · {t.department}</span>
                    </span>
                  </span>
                </td>
                <td>{t.faceRegistered ? <Pill tone="brand">Registered</Pill> : <Pill tone="amber">Not registered</Pill>}</td>
                <td>{t.faceRegisteredAt ? formatDay(t.faceRegisteredAt.slice(0, 10), { day: "numeric", month: "short", year: "numeric" }) : "—"}</td>
                <td className="text-right">
                  <Link href={`/admin/face/${t.id}`} className={t.faceRegistered ? btn.secondary : btn.primary}>
                    <ScanFace className="size-4" aria-hidden="true" /> {t.faceRegistered ? "Re-register" : "Register"}
                  </Link>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty icon={<Users className="size-6" aria-hidden="true" />} title="No active teachers" text="Add a teacher first." action={<Link href="/admin/teachers/new" className={btn.primary}>Add Teacher</Link>} />
        )}
      </Panel>
    </>
  );
}
