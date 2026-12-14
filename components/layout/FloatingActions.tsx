"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

/** Floating WhatsApp / call / back-to-top buttons (from the old site's FAB component). */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  // On phones the buttons wait until the visitor scrolls, so they never cover the buttons in the first screen.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      setScrolled(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const btn = "grid size-12 place-items-center rounded-full shadow-lg transition-transform hover:scale-105";
  return (
    <div className={`fixed bottom-5 right-4 z-40 flex flex-col gap-3 transition-opacity duration-300 ${scrolled ? "" : "max-md:invisible max-md:opacity-0"}`}>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`${btn} border border-line-strong bg-black/80 text-brand backdrop-blur ${showTop ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
      <a href={waLink("Hi Rank Up Digitaly, I want to know more about your courses.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${btn} bg-[#25d366] text-white`}>
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>
      <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className={`${btn} bg-brand text-brand-ink shadow-[0_0_24px_-4px_rgba(57,255,20,0.8)]`}>
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}
