import Link from "@/components/ui/SmartLink";
import { Briefcase, ExternalLink, Phone, Search } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { listApplications } from "@/lib/server/jobs";
import { JOB_STATUS, JOB_STATUS_LABEL } from "@/lib/jobs";
import { dayKey, formatDay, formatTime } from "@/lib/time";
import { btn, Empty, inputCls, PageHeader, Panel, Table } from "@/components/portal/ui";
import { JobStatusPill } from "@/components/portal/JobStatusPill";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata = { title: "Job Applications" };

export default async function AdminJobsPage({ searchParams }: PageProps<"/admin/jobs">) {
  await requireRole("admin");
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const status = typeof sp.status === "string" ? sp.status : "";
  const page = Math.min(1000, Math.max(1, Math.trunc(Number(sp.page)) || 1));
  const { rows, total, pages, counts } = await listApplications({ q, status, page });
  const all = JOB_STATUS.reduce((n, s) => n + counts[s], 0);

  const href = (next: { status?: string; page?: number }) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    const s = next.status ?? status;
    if (s) p.set("status", s);
    if (next.page && next.page > 1) p.set("page", String(next.page));
    return `/admin/jobs${p.size ? `?${p}` : ""}`;
  };

  return (
    <>
      <PageHeader
        title="Job Applications"
        text={`${all} total · ${counts.new} new`}
        actions={
          <Link href="/jobs" target="_blank" className={btn.secondary}>
            <ExternalLink className="size-4" aria-hidden="true" /> View Jobs page
          </Link>
        }
      />
      <Panel>
        <nav aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2">
          {[{ key: "", label: "All", n: all }, ...JOB_STATUS.map((s) => ({ key: s as string, label: JOB_STATUS_LABEL[s], n: counts[s] }))].map((f) => (
            <Link
              key={f.key}
              href={href({ status: f.key })}
              aria-current={status === f.key ? "true" : undefined}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-muted hover:border-brand hover:text-brand aria-[current=true]:border-brand aria-[current=true]:bg-brand/10 aria-[current=true]:text-brand"
            >
              {f.label} <span className="tabular-nums">{f.n}</span>
            </Link>
          ))}
        </nav>
        <form role="search" className="mb-4 flex flex-wrap gap-2">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Search applications</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input name="q" defaultValue={q} placeholder="Search by name, mobile, email, city or field" className={`${inputCls} pl-9`} />
          </label>
          <button className={btn.secondary}>Search</button>
        </form>
        {rows.length ? (
          <Table label="Job applications" head={["Student", "Looking for", "Status", "Received", "Contact"]}>
            {rows.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link href={`/admin/jobs/${a.id}`} className="block py-1 hover:text-brand">
                    <span className="block font-medium">{a.fullName}</span>
                    <span className="text-xs text-muted">
                      {a.city} · {a.experience}
                    </span>
                  </Link>
                </td>
                <td>
                  {a.lookingFor}
                  <span className="block text-xs text-muted">{a.field}</span>
                </td>
                <td>
                  <JobStatusPill status={a.status} />
                </td>
                <td className="whitespace-nowrap">
                  {formatDay(dayKey(a.createdAt), { day: "numeric", month: "short", year: "numeric" })}
                  <span className="block text-xs text-muted">{formatTime(a.createdAt)}</span>
                </td>
                <td>
                  <span className="flex gap-2">
                    <a href={`tel:+91${a.mobile}`} aria-label={`Call ${a.fullName}`} className="grid size-11 place-items-center rounded-xl border border-line hover:border-brand hover:text-brand">
                      <Phone className="size-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`https://wa.me/91${a.mobile}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${a.fullName}`}
                      className="grid size-11 place-items-center rounded-xl border border-line hover:border-brand hover:text-brand"
                    >
                      <WhatsAppIcon className="size-4" />
                    </a>
                  </span>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty
            icon={<Briefcase className="size-6" aria-hidden="true" />}
            title={all ? "No matching applications" : "No applications yet"}
            text={all ? "Try another search or status." : "When a student fills the form on the Jobs page, the details appear here."}
          />
        )}
        {pages > 1 ? (
          <nav aria-label="Pages" className="mt-4 flex items-center justify-between gap-3 text-sm text-muted">
            {page > 1 ? <Link href={href({ page: page - 1 })} className={btn.secondary}>Previous</Link> : <span />}
            <span>
              Page {page} of {pages} · {total} applications
            </span>
            {page < pages ? <Link href={href({ page: page + 1 })} className={btn.secondary}>Next</Link> : <span />}
          </nav>
        ) : null}
      </Panel>
    </>
  );
}
