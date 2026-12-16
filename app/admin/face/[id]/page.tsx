import { notFound } from "next/navigation";
import { requireRole } from "@/lib/server/auth";
import { getTeacher } from "@/lib/server/teachers";
import { Alert, PageHeader } from "@/components/portal/ui";
import { FaceRegister } from "@/components/portal/face/FaceRegister";

export const metadata = { title: "Register Face" };

export default async function RegisterFacePage({ params }: PageProps<"/admin/face/[id]">) {
  await requireRole("admin");
  const t = await getTeacher((await params).id);
  if (!t) notFound();
  return (
    <>
      <PageHeader title="Register Face" text={`${t.fullName} · ${t.teacherId}`} />
      {t.status !== "active" ? <div className="mb-4"><Alert tone="amber">This teacher is inactive. They cannot log in until activated.</Alert></div> : null}
      <FaceRegister teacherId={t.id} name={t.fullName} registered={t.faceRegistered} />
    </>
  );
}
