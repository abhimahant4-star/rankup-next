"use client";

import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

const desktop: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: "transparent" },
  // The particles drift slowly, so 30 fps looks the same as 60 at half the work.
  fpsLimit: 30,
  detectRetina: false,
  particles: {
    number: { value: 45, density: { enable: true, width: 1400, height: 900 } },
    paint: { fill: { enable: true, color: { value: ["#39ff14", "#b6f500"] } } },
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

/** The particle canvas itself. Kept in its own file so the library is only downloaded where it runs. */
export default function ParticlesCanvas() {
  return (
    <ParticlesProvider init={init}>
      <Particles id="bg-particles" className="size-full" options={desktop} />
    </ParticlesProvider>
  );
}
