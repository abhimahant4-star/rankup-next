import Link from "@/components/ui/SmartLink";
import { Search, UserPlus, Users } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { listTeachers } from "@/lib/server/teachers";
import { Avatar, btn, Empty, inputCls, PageHeader, Panel, Pill, Table } from "@/components/portal/ui";

export const metadata = { title: "All Teachers" };

export default async function TeachersPage({ searchParams }: PageProps<"/admin/teachers">) {
  await requireRole("admin");
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const teachers = await listTeachers({ q, status });

  return (
    <>
      <PageHeader
        title="All Teachers"
        text={`${teachers.length} teacher${teachers.length === 1 ? "" : "s"}${q ? ` matching “${q}”` : ""}`}
        actions={
          <Link href="/admin/teachers/new" className={btn.primary}>
            <UserPlus className="size-4" aria-hidden="true" /> Add Teacher
          </Link>
        }
      />
      <Panel>
        <form role="search" className="mb-4 flex flex-wrap gap-2">
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Search by name or teacher ID</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input name="q" defaultValue={q} placeholder="Search by name, ID, mobile or email" className={`${inputCls} pl-9`} />
          </label>
          <label>
            <span className="sr-only">Status</span>
            <select name="status" defaultValue={status} className={inputCls}>
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
          <button className={btn.secondary}>Search</button>
          {q || status ? (
            <Link href="/admin/teachers" className={btn.ghost}>
              Clear
            </Link>
          ) : null}
        </form>

        {teachers.length ? (
          <Table label="Teachers" head={["Teacher", "Department", "Mobile", "Face ID", "Status", ""]}>
            {teachers.map((t) => (
              <tr key={t.id}>
                <td>
                  <Link href={`/admin/teachers/${t.id}`} className="flex items-center gap-3 hover:text-brand">
                    <Avatar id={t.id} name={t.fullName} hasPhoto={t.hasPhoto} />
                    <span>
                      <span className="block font-medium">{t.fullName}</span>
                      <span className="text-xs text-muted">{t.teacherId}</span>
                    </span>
                  </Link>
                </td>
                <td>{t.department}</td>
                <td>
                  <a href={`tel:+91${t.mobile}`} className="hover:text-brand">{t.mobile}</a>
                </td>
                <td>{t.faceRegistered ? <Pill tone="brand">Registered</Pill> : <Pill tone="amber">Not registered</Pill>}</td>
                <td>{t.status === "active" ? <Pill tone="brand">Active</Pill> : <Pill tone="muted">Inactive</Pill>}</td>
                <td className="text-right">
                  <Link href={`/admin/teachers/${t.id}/edit`} className="text-sm text-brand hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty
            icon={<Users className="size-6" aria-hidden="true" />}
            title={q || status ? "No teachers match your search" : "No teachers yet"}
            text={q || status ? "Try another name or ID." : "Add your first teacher to get started."}
            action={!q && !status ? <Link href="/admin/teachers/new" className={btn.primary}>Add Teacher</Link> : undefined}
          />
        )}
      </Panel>
    </>
  );
}
