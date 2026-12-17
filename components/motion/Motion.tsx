"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide motion layer.
 * - Native scrolling (no smooth-scroll library: it made scrolling feel heavy on slower phones and laptops).
 * - [data-reveal] elements fade/slide in on scroll; [data-stagger] reveals its children in sequence.
 * - [data-count] numbers count up once when visible.
 * Content is fully visible in the server HTML; motion is applied only after hydration and is skipped
 * entirely for prefers-reduced-motion users (UI UX Pro Max motion rule #5).
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // Elements already on screen when the page opens stay as they are: hiding them after load and
    // fading them in again only made the page feel slower.
    const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (onScreen(el)) return;
        gsap.from(el, {
          autoAlpha: 0,
          y: 28,
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
        if (onScreen(el)) return;
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 24,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.dataset.count ?? "";
        const m = raw.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
        if (!m) return;
        const [, pre, num, post] = m;
        const target = Number(num.replace(/,/g, ""));
        const decimals = num.includes(".") ? num.split(".")[1].length : 0;
        const grouped = num.includes(",");
        const fmt = (v: number) => {
          const n = decimals ? v.toFixed(decimals) : Math.round(v).toString();
          return pre + (grouped ? Number(n).toLocaleString("en-IN") : n) + post;
        };
        const state = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            el.textContent = fmt(0);
            gsap.to(state, { v: target, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = fmt(state.v)) });
          },
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
