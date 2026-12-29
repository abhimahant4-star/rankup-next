"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Phones: a heading that opens and closes its links, which keeps the footer short. Larger screens: always open, no button. */
export function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex min-h-14 w-full items-center justify-between border-b border-line text-left text-base font-semibold sm:hidden"
      >
        {title}
        <ChevronDown className={`size-5 text-brand transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className={open ? "max-sm:py-3" : "max-sm:hidden"}>{children}</div>
    </>
  );
}
