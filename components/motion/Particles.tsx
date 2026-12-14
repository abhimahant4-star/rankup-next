"use client";

import { useEffect, useState } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: { value: 60, density: { enable: true, width: 1400, height: 900 } },
    color: { value: ["#39ff14", "#b6f500"] },
    opacity: { value: { min: 0.15, max: 0.5 } },
    size: { value: { min: 1, max: 2.4 } },
    links: { enable: true, color: "#39ff14", distance: 140, opacity: 0.12, width: 1 },
    move: { enable: true, speed: 0.6, outModes: { default: "out" } },
  },
  interactivity: {
    detectsOn: "window",
    events: { onHover: { enable: true, mode: "grab" }, resize: { enable: true } },
    modes: { grab: { distance: 160, links: { opacity: 0.35 } } },
  },
};

const init = async (engine: Engine) => {
  await loadSlim(engine);
};

/** Decorative particle network behind every page. Skipped for reduced-motion users and small screens. */
export function ParticleField() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.innerWidth >= 768;
    if (!ok) return;
    // Start once the page is idle so it never competes with the content for the main thread.
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const start = () => setEnabled(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start);
    else setTimeout(start, 1200);
  }, []);

  if (!enabled) return null;
  return (
    // Fixed wrapper: the canvas is out of the page flow from its first frame, so it can't shift content.
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <ParticlesProvider init={init}>
        <Particles id="bg-particles" className="size-full" options={options} />
      </ParticlesProvider>
    </div>
  );
}
