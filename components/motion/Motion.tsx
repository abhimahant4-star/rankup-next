"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Counts a number like "5,000+" up from zero, keeping its prefix, suffix and commas. */
function countUp(el: HTMLElement) {
  const raw = el.dataset.count ?? "";
  const m = raw.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num.replace(/,/g, ""));
  const decimals = num.split(".")[1]?.length ?? 0;
  const grouped = num.includes(",");
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / 1400));
    if (t === 1) {
      el.textContent = raw;
      return;
    }
    const v = (target * (1 - (1 - t) ** 3)).toFixed(decimals);
    el.textContent = pre + (grouped ? Number(v).toLocaleString("en-IN") : v) + post;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Site-wide motion layer, using only what the browser has built in (no animation library to download).
 * - [data-reveal] fades in on scroll; [data-stagger] reveals its children one after another.
 * - [data-count] numbers count up once when visible.
 * Content is fully visible in the server HTML. Nothing already on screen is hidden, and it is all skipped for
 * people who prefer reduced motion.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hidden = new Set<HTMLElement>();
    const parts = (el: HTMLElement) => (el.hasAttribute("data-stagger") ? ([...el.children] as HTMLElement[]) : [el]);
    const show = (el: HTMLElement) => {
      hidden.delete(el);
      el.style.opacity = "";
    };

    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const el = target as HTMLElement;
          const first = !seen.has(el);
          seen.add(el);
          const count = el.hasAttribute("data-count");
          if (!isIntersecting) {
            // First report: below the screen, so hide it until it is scrolled to.
            // Later reports: jumped past (End key, #link), so just show it.
            if (count) continue;
            if (first && boundingClientRect.top > 0) {
              for (const p of parts(el)) {
                hidden.add(p);
                p.style.opacity = "0";
              }
            } else if (boundingClientRect.top < 0) {
              parts(el).forEach(show);
              io.unobserve(el);
            }
            continue;
          }
          io.unobserve(el);
          if (count) countUp(el);
          else
            parts(el).forEach((p, i) => {
              if (!hidden.has(p)) return;
              show(p);
              p.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], {
                duration: 420,
                delay: Math.min(i, 8) * 50,
                easing: EASE,
                fill: "backwards",
              });
            });
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal], [data-stagger], [data-count]").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      hidden.forEach((el) => (el.style.opacity = ""));
    };
  }, [pathname]);

  return null;
}
