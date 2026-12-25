"use client";

import { useRef, useState } from "react";
import Link from "@/components/ui/SmartLink";
import { useRouter } from "next/navigation";
import { CircleCheck, CircleX, Loader2, LogIn, LogOut, RotateCcw, ScanFace } from "lucide-react";
import { api } from "../api";
import { Alert, btn, Panel } from "../ui";
import { CameraView, useCamera } from "./Camera";
import { analyse, loadFaceApi } from "./engine";
import { findStep, MIN_SCORE, STEP_TEXT, type Frame, type Step } from "@/lib/liveness";
import { formatDuration, formatTime } from "@/lib/time";

type Action = "check-in" | "check-out";
type Result = { action: Action; record: { checkIn: string | null; checkOut: string | null; workedMs: number } };

const MAX_FRAMES = 110;
const TIME_LIMIT_MS = 45000;

/**
 * Face attendance: camera → steady single face → server challenge (one small head turn to either side)
 * → frames sent to the server, which re-checks liveness and matches the face before saving the server time.
 */
export function MarkAttendance({ action }: { action: Action }) {
  const router = useRouter();
  const cam = useCamera();
  const [phase, setPhase] = useState<"idle" | "loading" | "align" | "challenge" | "sending" | "done" | "failed">("idle");
  const [hint, setHint] = useState("");
  const [tone, setTone] = useState<"muted" | "brand" | "red" | "amber">("muted");
  const [steps, setSteps] = useState<Step[]>([]);
  const [doneSteps, setDoneSteps] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const running = useRef(false);

  const fail = (msg: string) => {
    running.current = false;
    cam.stop();
    setError(msg);
    setPhase("failed");
  };

  async function start() {
    setError("");
    setDoneSteps(0);
    setSteps([]);
    setPhase("loading");
    setHint("Loading face recognition…");
    try {
      const [faceapi, ok] = await Promise.all([loadFaceApi(), cam.start()]);
      if (!ok) return setPhase("idle");
      running.current = true;
      const video = cam.videoRef.current!;

      // 1. Wait for one steady, front-facing face.
      setPhase("align");
      setHint("Starting face recognition (the first scan can take up to 20 seconds)…");
      let steady = 0;
      const alignUntil = performance.now() + 45000;
      while (running.current && steady < 2) {
        if (performance.now() > alignUntil) return fail("No clear face found. Sit in good light, face the camera and try again.");
        const a = await analyse(faceapi, video);
        const problem =
          a.count === 0
            ? "No face found. Look at the camera."
            : a.count > 1
              ? "Only you should be in front of the camera."
              : (a.size ?? 0) < 0.2
                ? "Come a little closer."
                : Math.abs(a.frame!.yaw) > 0.2
                  ? "Look straight at the camera."
                  : "";
        steady = problem ? 0 : steady + 1;
        setTone(problem ? (a.count > 1 ? "red" : "amber") : "brand");
        setHint(problem || "Hold still…");
      }
      if (!running.current) return;

      // 2. Get a one-time challenge from the server.
      const ch = await api<{ token: string; steps: Step[] }>("/api/teacher/attendance/challenge", "POST", { action });
      setSteps(ch.steps);
      setPhase("challenge");

      // 3. Record frames while the teacher does the steps.
      const frames: Frame[] = [];
      const t0 = performance.now();
      let at = 0;
      let stepIdx = 0;
      let extra = 0;
      while (running.current) {
        if (performance.now() - t0 > TIME_LIMIT_MS || frames.length >= MAX_FRAMES) return fail("Time is up. Please try again and follow the instructions on screen.");
        const a = await analyse(faceapi, video);
        if (a.count > 1) return fail("More than one face was seen. Only you should be in front of the camera.");
        // Unclear frames are skipped, not sent (the server rejects any frame below MIN_SCORE).
        if (a.count === 0 || a.frame!.score < MIN_SCORE) {
          setTone("amber");
          setHint("Keep your face inside the oval, in good light.");
          continue;
        }
        frames.push({ ...a.frame!, t: Math.round(performance.now() - t0) });
        if (stepIdx < ch.steps.length) {
          setTone("brand");
          setHint(STEP_TEXT[ch.steps[stepIdx]]);
          const i = findStep(frames, ch.steps[stepIdx], at);
          if (i >= 0) {
            at = i + 1;
            stepIdx++;
            setDoneSteps(stepIdx);
          }
        } else {
          setHint("Done, look at the camera…");
          if (++extra >= 2 && frames.length >= 6) break; // the server needs at least 6 frames
        }
      }
      if (!running.current) return;
      cam.stop();
      running.current = false;

      // 4. The server checks everything again and saves its own time.
      setPhase("sending");
      const r = await api<Result>("/api/teacher/attendance/mark", "POST", { token: ch.token, action, frames });
      setResult(r);
      setPhase("done");
      router.refresh();
    } catch (e) {
      fail((e as Error).message);
    }
  }

  function cancel() {
    running.current = false;
    cam.stop();
    setPhase("idle");
  }

  if (phase === "done" && result) {
    const r = result.record;
    return (
      <Panel>
        <div className="flex flex-col items-center gap-3 py-8 text-center" role="status">
          <CircleCheck className="size-16 text-brand" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold">{result.action === "check-in" ? "Checked in!" : "Checked out!"}</h2>
          <p className="text-muted">
            {result.action === "check-in" ? `Your check-in time is ${formatTime(r.checkIn)}.` : `Check-out at ${formatTime(r.checkOut)}. You worked ${formatDuration(r.workedMs)} today.`}
          </p>
          <Link href="/teacher" className={`${btn.primary} mt-3`}>Go to dashboard</Link>
        </div>
      </Panel>
    );
  }

  const busy = phase === "loading" || phase === "align" || phase === "challenge" || phase === "sending";
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <Panel>
        <CameraView videoRef={cam.videoRef} on={cam.on} tone={tone}>
          {!cam.on ? (
            <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted">
              {phase === "loading" || phase === "sending" ? (
                <span className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" aria-hidden="true" /> {phase === "sending" ? "Verifying your face…" : hint}</span>
              ) : phase === "failed" ? (
                <span className="flex flex-col items-center gap-2 text-red-400"><CircleX className="size-10" aria-hidden="true" /> Not marked</span>
              ) : (
                <span className="flex flex-col items-center gap-2"><ScanFace className="size-10" aria-hidden="true" /> Camera is off</span>
              )}
            </div>
          ) : null}
        </CameraView>
        {phase === "align" || phase === "challenge" ? (
          <p className="mt-4 text-center text-lg font-semibold" aria-live="polite">{hint}</p>
        ) : null}
      </Panel>

      <Panel title={action === "check-in" ? "Check in with Face ID" : "Check out with Face ID"}>
        {steps.length ? (
          <ol className="mb-5 grid gap-2">
            {steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm ${i < doneSteps ? "border-brand/50 text-brand" : i === doneSteps ? "border-line-strong" : "border-line text-muted"}`}>
                {i < doneSteps ? <CircleCheck className="size-4 shrink-0" aria-hidden="true" /> : <span className="grid size-4 shrink-0 place-items-center text-xs">{i + 1}</span>}
                {STEP_TEXT[s]}
              </li>
            ))}
          </ol>
        ) : (
          <ul className="mb-5 grid list-disc gap-1.5 pl-5 text-sm text-muted">
            <li>Sit in good light and look straight at the camera.</li>
            <li>Remove mask or sunglasses. Only you should be in view.</li>
            <li>You will be asked to turn your head a little to either side. This proves it is really you, not a photo.</li>
          </ul>
        )}
        {cam.error ? <div className="mb-4"><Alert>{cam.error}</Alert></div> : null}
        {error ? <div className="mb-4"><Alert>{error}</Alert></div> : null}
        {busy ? (
          <button type="button" className={btn.secondary} onClick={cancel} disabled={phase === "sending"}>Cancel</button>
        ) : (
          <button type="button" className={`${btn.primary} w-full sm:w-auto`} onClick={start}>
            {phase === "failed" ? <RotateCcw className="size-4" aria-hidden="true" /> : action === "check-in" ? <LogIn className="size-4" aria-hidden="true" /> : <LogOut className="size-4" aria-hidden="true" />}
            {phase === "failed" ? "Try again" : action === "check-in" ? "Start face scan to check in" : "Start face scan to check out"}
          </button>
        )}
      </Panel>
    </div>
  );
}
