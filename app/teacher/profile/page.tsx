import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { Avatar, PageHeader, Panel, Pill } from "@/components/portal/ui";
import { TeacherDetails } from "@/components/portal/TeacherDetails";

export const metadata = { title: "My Profile" };

export default async function MyProfile() {
  const user = await requireRole("teacher");
  const t = (await getTeacher(user.id))!;
  return (
    <>
      <PageHeader title="My Profile" text="To change any detail, please contact the admin." />
      <Panel>
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} size="size-20" />
          <div>
            <p className="font-display text-xl font-bold">{t.fullName}</p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted">
              {t.teacherId}
              {t.faceRegistered ? <Pill tone="brand">Face ID registered</Pill> : <Pill tone="amber">Face ID not registered</Pill>}
            </p>
          </div>
        </div>
        <TeacherDetails t={t} showSalary />
      </Panel>
    </>
  );
}
