import type { ReactNode } from "react";
import Link from "@/components/ui/SmartLink";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { getApplication } from "@/lib/server/jobs";
import { dayKey, formatDay, formatTime } from "@/lib/time";
import { btn, PageHeader, Panel } from "@/components/portal/ui";
import { JobActions } from "@/components/portal/JobActions";
import { JobDelete } from "@/components/portal/JobDelete";
import { JobStatusPill } from "@/components/portal/JobStatusPill";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata = { title: "Job Application" };

export default async function AdminJobPage({ params }: PageProps<"/admin/jobs/[id]">) {
  await requireRole("admin");
  const a = await getApplication((await params).id);
  if (!a) notFound();

  const details: [string, ReactNode][] = [
    ["Mobile", `+91 ${a.mobile}`],
    ["Email", a.email],
    ["City", a.city],
    ["Looking for", a.lookingFor],
    ["Field", a.field],
    ["Qualification", a.qualification],
    ["Experience", a.experience],
    ["Rank Up student", a.student],
    ["Skills", a.skills || "—"],
    [
      "Resume / portfolio",
      a.resumeUrl ? (
        <a href={a.resumeUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-brand hover:underline">
          {a.resumeUrl}
        </a>
      ) : (
        "—"
      ),
    ],
    ["Message", a.message ? <span className="whitespace-pre-line">{a.message}</span> : "—"],
  ];
  const hello = `Hi ${a.fullName}, this is Rank Up Digitaly. You filled our job / internship form.`;

  return (
    <>
      <Link href="/admin/jobs" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-brand">
        <ArrowLeft className="size-4" aria-hidden="true" /> All applications
      </Link>
      <PageHeader
        title={a.fullName}
        text={
          <span className="flex flex-wrap items-center gap-3">
            <JobStatusPill status={a.status} />
            Received {formatDay(dayKey(a.createdAt))}, {formatTime(a.createdAt)}
          </span>
        }
        actions={
          <>
            <a href={`https://wa.me/91${a.mobile}?text=${encodeURIComponent(hello)}`} target="_blank" rel="noopener noreferrer" className={btn.primary}>
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
            <a href={`tel:+91${a.mobile}`} className={btn.secondary}>
              <Phone className="size-4" aria-hidden="true" /> Call
            </a>
            <a href={`mailto:${a.email}`} className={btn.secondary}>
              <Mail className="size-4" aria-hidden="true" /> Email
            </a>
            <JobDelete id={a.id} name={a.fullName} />
          </>
        }
      />
      <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Panel title="Details">
          <dl className="grid gap-4 text-sm sm:grid-cols-[170px_1fr]">
            {details.map(([k, v]) => (
              <div key={k} className="grid gap-1 sm:contents">
                <dt className="text-muted">{k}</dt>
                <dd className="min-w-0 [overflow-wrap:anywhere]">{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Follow-up">
          <JobActions id={a.id} status={a.status} notes={a.notes} />
          {a.updatedBy ? <p className="mt-4 text-xs text-muted">Last updated by {a.updatedBy}</p> : null}
        </Panel>
      </div>
    </>
  );
}
