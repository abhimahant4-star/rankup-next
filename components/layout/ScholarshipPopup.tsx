"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GraduationCap, X } from "lucide-react";
import { BRANCHES, COURSES, LANGUAGES } from "@/lib/site";
import { EnquiryForm } from "@/components/ui/EnquiryForm";

const KEY = "scholarship-popup-closed";
const WAIT_DAYS = 3; // after closing, the popup stays away this long
const DELAY_MS = 10000; // shows after 10 seconds, or earlier once the visitor scrolls 35% of the page

/**
 * "Up to 50% scholarship" popup. Native <dialog>: Escape and the X close it, focus returns to the page.
 * It waits for the visitor to read first (Google penalises pop-ups that cover a page right away on phones)
 * and never shows on the contact and jobs pages, which have their own form.
 */
export function ScholarshipPopup() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/contact-us" || pathname === "/jobs") return;
    const closedAt = Number(localStorage.getItem(KEY) ?? 0);
    if (Date.now() - closedAt < WAIT_DAYS * 864e5) return;

    let done = false;
    const open = () => {
      if (done || document.querySelector("dialog[open]")) return;
      done = true;
      ref.current?.showModal();
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0 && scrollY / max > 0.35) open();
    };
    const timer = window.setTimeout(open, DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, [pathname]);

  const close = () => ref.current?.close();
  return (
    <dialog
      ref={ref}
      aria-labelledby="scholarship-title"
      data-lenis-prevent
      onClose={() => localStorage.setItem(KEY, String(Date.now()))}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border border-brand/40 bg-[#050805] p-0 text-text shadow-[0_0_80px_-20px_rgba(57,255,20,0.6)] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-brand/25 via-black to-accent/10 px-6 pb-6 pt-8 text-center">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-full border border-line-strong bg-black/60 hover:border-brand hover:text-brand"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-brand text-brand-ink">
          <GraduationCap className="size-8" aria-hidden="true" />
        </span>
        <p className="relative mt-4 text-sm font-semibold uppercase tracking-widest text-accent">Admissions open</p>
        <h2 id="scholarship-title" className="relative mt-1 font-display text-3xl font-bold leading-tight sm:text-4xl">
          Up to <span className="text-gradient">50% Scholarship</span>
        </h2>
        <p className="relative mt-2 text-sm text-muted">On our courses in Mohali, Patiala, Kharar and online. Apply now and our team will check your eligibility.</p>
      </div>
      <div className="p-4 sm:p-5 [&_.card]:border-0 [&_.card]:bg-transparent [&_.card]:p-0 [&_.card]:shadow-none">
        <EnquiryForm
          context="Scholarship (up to 50%) application"
          fields={[
            { name: "name", label: "Full Name", required: true },
            { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
          ]}
          selects={[
            { name: "course", label: "Course", options: [...COURSES, ...LANGUAGES].map((c) => c.label) },
            { name: "branch", label: "Branch", options: ["Mohali / Chandigarh", ...BRANCHES.map((b) => b.city), "Live Online"] },
          ]}
          submit="Apply Now"
          secure="Your details go to our team on WhatsApp."
          successTitle="Application sent!"
          successText="Our team will contact you about your scholarship."
        />
      </div>
    </dialog>
  );
}
