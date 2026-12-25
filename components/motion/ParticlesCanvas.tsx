"use client";

import { useEffect, useRef } from "react";

const LINK = 140; // px: dots closer than this are joined by a line
const FRAME_MS = 1000 / 30; // the dots drift slowly, so 30 fps looks the same as 60 at half the work

/** Slowly drifting dots joined by faint lines. Stops while the page scrolls or the tab is hidden, to keep scrolling smooth. */
export default function ParticlesCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
    };
    resize();
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const dots = Array.from({ length: 45 }, (_, i) => ({
      x: rand(0, w),
      y: rand(0, h),
      vx: rand(-0.4, 0.4),
      vy: rand(-0.4, 0.4),
      r: rand(1, 2.4),
      a: rand(0.15, 0.5),
      c: i % 2 ? "#39ff14" : "#b6f500",
    }));

    let frame = 0;
    let last = 0;
    let scrolledAt = -1000;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < FRAME_MS - 2 || now - scrolledAt < 150) return;
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#39ff14";
      ctx.lineWidth = 1;
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist > LINK) continue;
          ctx.globalAlpha = 0.12 * (1 - dist / LINK);
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
        }
        ctx.globalAlpha = d.a;
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    const onScroll = () => {
      scrolledAt = performance.now();
    };
    frame = requestAnimationFrame(draw);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="size-full" />;
}
