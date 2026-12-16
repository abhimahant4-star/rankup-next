import { notFound } from "next/navigation";
import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { PageHeader } from "@/components/portal/ui";
import { TeacherForm } from "@/components/portal/TeacherForm";

export const metadata = { title: "Edit Teacher" };

export default async function EditTeacherPage({ params }: PageProps<"/admin/teachers/[id]/edit">) {
  await requireRole("admin");
  const teacher = await getTeacher((await params).id);
  if (!teacher) notFound();
  return (
    <>
      <PageHeader title={`Edit ${teacher.fullName}`} text={teacher.teacherId} />
      <TeacherForm teacher={teacher} />
    </>
  );
}
