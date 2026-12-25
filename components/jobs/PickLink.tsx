"use client";

import type { ReactNode } from "react";

export type JobPick = { lookingFor?: string; field?: string };
export const JOB_PICK = "job-pick";

/** Jumps to the form and fills in one choice there. Without JavaScript it is still a normal link to the form. */
export function PickLink({ pick, className, children }: { pick: JobPick; className?: string; children: ReactNode }) {
  return (
    <a href="#apply" className={className} onClick={() => window.dispatchEvent(new CustomEvent<JobPick>(JOB_PICK, { detail: pick }))}>
      {children}
    </a>
  );
}
