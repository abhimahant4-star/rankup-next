"use client";

import { useEffect, useRef } from "react";

/**
 * Silent decorative video. It shows its poster first, downloads the video only when it is on screen and the page
 * has finished loading, and pauses off screen. Phones, Data Saver and reduced-motion users keep the poster.
 */
export function LazyVideo({ name, className = "" }: { name: "one" | "nine"; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    if (window.innerWidth < 768 || connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      if (!v.src) v.src = `/videos/${name}.mp4`;
      v.play().catch(() => {}); // autoplay blocked: the poster stays
    });
    const start = () => io.observe(v);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io.disconnect();
    };
  }, [name]);

  return <video ref={ref} className={className} poster={`/videos/${name}.webp`} muted loop playsInline preload="none" aria-hidden="true" />;
}
