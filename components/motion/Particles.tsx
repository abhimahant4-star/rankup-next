"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Loaded only on devices that run the animation, so phones never download the particle library.
const ParticlesCanvas = dynamic(() => import("./ParticlesCanvas"), { ssr: false });

/**
 * Whether this device should run the particle animation. It is decoration only, so it is skipped on phones,
 * on devices with few CPU cores or little memory, with Data Saver on, and for reduced-motion users.
 */
function canAnimate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if ((nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4) return false;
  return !nav.connection?.saveData;
}

/** Decorative particle network behind every page, on desktops that can afford it. */
export function ParticleField() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!canAnimate()) return;
    // Start once the page is idle so it never competes with the content for the main thread.
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const start = () => setOn(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start);
    else setTimeout(start, 1200);
  }, []);

  if (!on) return null;
  return (
    // Fixed wrapper: the canvas is out of the page flow from its first frame, so it can't shift content.
    // h-lvh keeps its size steady when a window resizes, which would otherwise restart the animation.
    <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh" aria-hidden="true">
      <ParticlesCanvas />
    </div>
  );
}
