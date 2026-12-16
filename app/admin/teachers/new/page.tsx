import { requireRole } from "@/lib/server/auth";
import { PageHeader } from "@/components/portal/ui";
import { TeacherForm } from "@/components/portal/TeacherForm";

export const metadata = { title: "Add Teacher" };

export default async function NewTeacherPage() {
  await requireRole("admin");
  return (
    <>
      <PageHeader title="Add Teacher" text="Fields marked * are required. A login account is created with the details below." />
      <TeacherForm />
    </>
  );
}
