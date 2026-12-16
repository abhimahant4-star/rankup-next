/**
 * Face matching and liveness rules, shared by the browser (to guide the teacher) and the server
 * (which re-checks every frame before marking attendance; the browser's verdict is never trusted).
 */

/** "turn" (either side) is what new challenges use; blink/left/right are kept for challenges already issued. */
export type Step = "turn" | "blink" | "left" | "right";
export type Frame = { t: number; descriptor: number[]; ear: number; yaw: number; score: number };

export const STEP_TEXT: Record<Step, string> = {
  turn: "Turn your head a little to either side",
  blink: "Close your eyes for a moment, then open them",
  left: "Slowly turn your head to your LEFT",
  right: "Slowly turn your head to your RIGHT",
};

/**
 * Face-embedding distance below which two faces count as the same person (face-api.js scale; 0.6 is its loose default).
 * Measured on the institute gallery: same person 0.15–0.30 across photos, different people 0.52–0.69.
 */
export const MATCH_DISTANCE = 0.5;
/** Share of frames that must match the registered face. */
export const MATCH_SHARE = 0.8;
/** Two different teachers' faces must be at least this far apart to register. */
export const DUPLICATE_DISTANCE = 0.4;
/**
 * Registration samples (straight, turned left/right, chin up) on a real phone camera spread more than
 * photos do, so each sample must be within this distance of one anchor sample (face-api.js same-person limit).
 */
export const SAMPLE_DISTANCE = 0.6;
/** While capturing, a new sample must be this close to the first (straight) sample, else it is retaken. */
export const CAPTURE_DISTANCE = 0.55;

/** True when one sample is within SAMPLE_DISTANCE of all the others (all samples are one person). */
export const samplesAgree = (samples: ArrayLike<number>[]) =>
  samples.some((a) => samples.every((b) => distance(a, b) <= SAMPLE_DISTANCE));
export const MIN_SCORE = 0.5;

export function distance(a: ArrayLike<number>, b: ArrayLike<number>) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2;
  return Math.sqrt(s);
}

/** Closest distance from a face to any of a teacher's registered samples. */
export const bestDistance = (d: ArrayLike<number>, samples: ArrayLike<number>[]) => Math.min(...samples.map((s) => distance(d, s)));

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? s[Math.floor(s.length / 2)] : 0;
};

/** Eye aspect ratio from the 6 points of one eye (68-point landmarks). ~0.3 open, <0.2 closed. */
export function eyeAspect(p: { x: number; y: number }[]) {
  const d = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
  return (d(p[1], p[5]) + d(p[2], p[4])) / (2 * d(p[0], p[3]) || 1);
}

/**
 * Head turn from landmarks: nose tip offset from the midpoint of the eyes, divided by the eye distance.
 * In the (unmirrored) camera image, positive = turned to the person's LEFT.
 */
export function yawOf(leftEye: { x: number }[], rightEye: { x: number }[], noseTip: { x: number }) {
  const lx = leftEye.reduce((s, p) => s + p.x, 0) / leftEye.length;
  const rx = rightEye.reduce((s, p) => s + p.x, 0) / rightEye.length;
  const span = Math.abs(rx - lx) || 1;
  return Math.max(-1, Math.min(1, (noseTip.x - (lx + rx) / 2) / span));
}

/**
 * Index of the first frame (at or after `from`) where the step was done, or -1.
 * Baselines come from the whole sequence so different faces and cameras work.
 */
export function findStep(frames: Frame[], step: Step, from = 0): number {
  if (step === "blink") {
    // The browser landmark model only partly closes the eye outline on a real blink (measured: open
    // eyes ~0.29, the most closed eyes in the gallery ~0.23), so a dip of 18% below the open level counts.
    const open = median(frames.map((f) => f.ear).filter((e) => e > 0.18)) || 0.3;
    for (let i = Math.max(1, from); i < frames.length; i++) {
      if (frames[i].ear < open * 0.82 && frames[i].ear < 0.27) {
        // must have been open just before, and open again afterwards (a real blink, not a photo of closed eyes)
        const before = frames.slice(Math.max(0, i - 4), i).some((f) => f.ear > open * 0.93);
        const after = frames.slice(i + 1, i + 8).some((f) => f.ear > open * 0.93);
        if (before && after) return i;
      }
    }
    return -1;
  }
  const centre = median(frames.slice(0, 3).map((f) => f.yaw));
  for (let i = from; i < frames.length; i++) {
    const turn = frames[i].yaw - centre;
    if (step === "turn") {
      if (Math.abs(turn) > TURN_YAW) return i;
      continue;
    }
    if (step === "left" ? turn > 0.2 : turn < -0.2) return i;
  }
  return -1;
}

/** True when every step was done, in order. */
export function stepsDone(frames: Frame[], steps: Step[]) {
  let at = 0;
  for (const s of steps) {
    const i = findStep(frames, s, at);
    if (i < 0) return false;
    at = i + 1;
  }
  return true;
}

/**
 * The challenge: one small head turn to either side (about 1–2 seconds). A blink step was dropped because
 * the browser landmark model does not reliably see closed eyes on phone cameras, so real teachers failed it.
 */
export function randomSteps(_rand?: () => number): Step[] {
  void _rand;
  return ["turn"];
}

/** Yaw change (nose offset / eye distance) that counts as a head turn: a real small turn gives 0.25+. */
export const TURN_YAW = 0.15;
