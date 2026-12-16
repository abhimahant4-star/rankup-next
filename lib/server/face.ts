import "server-only";
import { randomBytes, randomInt } from "node:crypto";
import { signToken, verifyToken } from "./token";
import { HttpError } from "./api";
import { UsedChallenge } from "@/models/Misc";
import { bestDistance, MATCH_DISTANCE, MATCH_SHARE, MIN_SCORE, randomSteps, stepsDone, type Frame, type Step } from "@/lib/liveness";

const CHALLENGE_SECONDS = 90;
type Challenge = { sub: string; action: "check-in" | "check-out"; steps: Step[]; nonce: string };

/** A signed, single-use liveness challenge for one teacher and one action. */
export async function issueChallenge(teacherId: string, action: Challenge["action"]) {
  const steps = randomSteps(() => randomInt(0, 1_000_000) / 1_000_000);
  const nonce = randomBytes(16).toString("hex");
  const token = await signToken({ sub: teacherId, action, steps, nonce }, `${CHALLENGE_SECONDS}s`, "liveness");
  return { token, steps, expiresIn: CHALLENGE_SECONDS };
}

/**
 * Checks an attendance attempt: the challenge belongs to this teacher and action, has not been used,
 * the frames show the challenge steps in order, and the face matches this teacher's own template.
 * Returns the median match distance.
 */
export async function verifyAttempt(
  teacherId: string,
  action: Challenge["action"],
  token: string,
  frames: Frame[],
  samples: number[][],
) {
  const ch = await verifyToken<Challenge>(token, "liveness");
  if (!ch) throw new HttpError(400, "The face check timed out. Please try again.");
  if (ch.sub !== teacherId || ch.action !== action) throw new HttpError(403, "This face check belongs to another session.");

  // Single use: the nonce can be stored only once.
  try {
    await UsedChallenge.create({ _id: ch.nonce, expiresAt: new Date(Date.now() + 10 * 60000) });
  } catch {
    throw new HttpError(409, "This face check was already used. Please try again.");
  }

  for (let i = 1; i < frames.length; i++) if (frames[i].t < frames[i - 1].t) throw new HttpError(400, "Invalid camera data.");
  if (frames.at(-1)!.t - frames[0].t > CHALLENGE_SECONDS * 1000) throw new HttpError(400, "The face check took too long. Please try again.");
  if (frames.some((f) => f.score < MIN_SCORE)) throw new HttpError(400, "Your face was not clear in every frame. Use better light and try again.");

  if (!stepsDone(frames, ch.steps)) {
    throw new HttpError(422, "Liveness check failed: the requested head movement or blink was not seen. A live face is required, not a photo or video.");
  }

  const dists = frames.map((f) => bestDistance(f.descriptor, samples));
  const matched = dists.filter((d) => d < MATCH_DISTANCE).length / dists.length;
  const med = [...dists].sort((a, b) => a - b)[Math.floor(dists.length / 2)];
  if (matched < MATCH_SHARE) throw new HttpError(422, "Face not recognised. Only your own face can mark your attendance.");
  return med;
}
