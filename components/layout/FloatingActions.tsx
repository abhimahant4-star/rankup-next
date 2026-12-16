"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, CalendarCheck, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const WA_TEXT = "Hi Rank Up Digitaly, I want to know more about your courses.";

/**
 * Phones: a fixed bar at the bottom (Book Demo / Call / WhatsApp), like an app's tab bar.
 * Tablets and desktops: round WhatsApp and call buttons. Back-to-top shows on both after scrolling.
 * The bar's height is reserved at the bottom of the page in globals.css (.has-action-bar).
 */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const btn = "grid size-12 place-items-center rounded-full shadow-lg transition-transform hover:scale-105";
  const cell = "flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors";
  return (
    <>
      <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-40 flex flex-col gap-3 md:bottom-5">
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`${btn} border border-line-strong bg-black/80 text-brand backdrop-blur ${showTop ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
        <a href={waLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${btn} bg-[#25d366] text-white max-md:hidden`}>
          <WhatsAppIcon className="size-7" />
        </a>
        <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className={`${btn} bg-brand text-brand-ink shadow-[0_0_24px_-4px_rgba(57,255,20,0.8)] max-md:hidden`}>
          <Phone className="size-5" aria-hidden="true" />
        </a>
      </div>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line-strong bg-[#050805]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <Link href="/contact-us#enquiry" className={`${cell} bg-brand text-brand-ink active:bg-brand/80`}>
          <CalendarCheck className="size-5" aria-hidden="true" />
          Book Demo
        </Link>
        <a href={SITE.phoneHref} className={`${cell} border-r border-line text-text active:bg-white/5`}>
          <Phone className="size-5 text-brand" aria-hidden="true" />
          Call Us
        </a>
        <a href={waLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" className={`${cell} text-text active:bg-white/5`}>
          <WhatsAppIcon className="size-5 text-[#25d366]" />
          WhatsApp
        </a>
      </nav>
    </>
  );
}
