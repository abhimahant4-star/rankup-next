"use client";

import { useRef, useState } from "react";
import Link from "@/components/ui/SmartLink";
import { useRouter } from "next/navigation";
import { Camera, CircleCheck, Loader2, RotateCcw, Save, Trash2 } from "lucide-react";
import { api } from "../api";
import { Alert, btn, Panel } from "../ui";
import { CameraView, useCamera } from "./Camera";
import { analyse, loadFaceApi } from "./engine";
import { CAPTURE_DISTANCE, distance } from "@/lib/liveness";

const PROMPTS = ["Look straight at the camera", "Turn your head a little to the left", "Turn your head a little to the right", "Lift your chin a little", "Look straight at the camera again"];

/** Admin captures 5 face samples of a teacher and saves them as the teacher's face template. */
export function FaceRegister({ teacherId, name, registered }: { teacherId: string; name: string; registered: boolean }) {
  const router = useRouter();
  const cam = useCamera();
  const [consent, setConsent] = useState(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "capturing" | "review" | "saving" | "done">("idle");
  const [hint, setHint] = useState("");
  const [tone, setTone] = useState<"muted" | "brand" | "red" | "amber">("muted");
  const [samples, setSamples] = useState<number[][]>([]);
  const [error, setError] = useState("");
  const running = useRef(false);

  async function start() {
    setError("");
    setSamples([]);
    setPhase("loading");
    setHint("Loading face recognition…");
    try {
      const [faceapi, ok] = await Promise.all([loadFaceApi(), cam.start()]);
      if (!ok) return setPhase("idle");
      setPhase("capturing");
      setHint("Starting face recognition (the first scan can take up to 20 seconds)…");
      running.current = true;
      const got: number[][] = [];
      let promptAt = performance.now();
      let prev: number[] | null = null;
      while (running.current && got.length < PROMPTS.length) {
        const a = await analyse(faceapi, cam.videoRef.current!);
        if (!running.current) break;
        if (a.count === 0) {
          setTone("amber");
          setHint("No face found. Face the camera in good light.");
        } else if (a.count > 1) {
          setTone("red");
          setHint("Only the teacher should be in front of the camera.");
        } else if ((a.size ?? 0) < 0.22) {
          setTone("amber");
          setHint("Come a little closer to the camera.");
        } else if (a.frame!.score < 0.7) {
          setTone("amber");
          setHint("Face not clear. Improve the light.");
        } else {
          const d = a.frame!.descriptor;
          // Only a steady frame counts (two frames in a row that agree), not one blurred by movement.
          const steady = prev !== null && distance(d, prev) < 0.3;
          prev = d;
          // Every sample must look like the first, straight one; otherwise this prompt is retaken.
          const sameFace = !got.length || distance(d, got[0]) <= CAPTURE_DISTANCE;
          const waited = performance.now() - promptAt;
          if (!sameFace && waited > 12000) {
            // The first sample was probably poor: start again from the straight sample.
            got.length = 0;
            setSamples([]);
            promptAt = performance.now();
            setTone("amber");
            setHint("Let us start again. Look straight at the camera and hold still.");
            continue;
          }
          setTone(sameFace || waited < 4000 ? "brand" : "amber");
          setHint(sameFace || waited < 4000 ? PROMPTS[got.length] : "Hold still, face the light and turn only a little.");
          // Give the teacher a moment to follow each prompt, and keep samples distinct.
          const fresh = !got.length || distance(d, got.at(-1)!) > 0.06;
          if (waited > 1200 && steady && sameFace && fresh) {
            got.push(d);
            setSamples([...got]);
            promptAt = performance.now();
          }
        }
      }
      cam.stop();
      if (got.length === PROMPTS.length) setPhase("review");
    } catch (e) {
      cam.stop();
      setError(`Could not start face recognition: ${(e as Error).message}`);
      setPhase("idle");
    }
  }

  function cancel() {
    running.current = false;
    cam.stop();
    setPhase("idle");
    setSamples([]);
  }

  async function save() {
    setPhase("saving");
    setError("");
    try {
      await api(`/api/admin/face/${teacherId}`, "POST", { descriptors: samples, consent: true });
      setPhase("done");
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
      setPhase("review");
    }
  }

  async function remove() {
    if (!confirm(`Delete ${name}'s face template? They cannot mark attendance until it is registered again.`)) return;
    try {
      await api(`/api/admin/face/${teacherId}`, "DELETE");
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (phase === "done") {
    return (
      <Panel>
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <CircleCheck className="size-14 text-brand" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold">Face registered for {name}</h2>
          <p className="text-sm text-muted">They can now log in and mark attendance with their face.</p>
          <div className="mt-2 flex gap-2">
            <Link href="/admin/face" className={btn.primary}>Back to Face Registration</Link>
            <Link href={`/admin/teachers/${teacherId}`} className={btn.secondary}>View profile</Link>
          </div>
        </div>
      </Panel>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <Panel>
        <CameraView videoRef={cam.videoRef} on={cam.on} tone={tone}>
          {!cam.on ? (
            <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-muted">
              {phase === "loading" ? (
                <span className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" aria-hidden="true" /> {hint}</span>
              ) : phase === "review" || phase === "saving" ? (
                <span className="flex flex-col items-center gap-2 text-brand"><CircleCheck className="size-10" aria-hidden="true" /> 5 samples captured</span>
              ) : (
                <span className="flex flex-col items-center gap-2"><Camera className="size-10" aria-hidden="true" /> Camera is off</span>
              )}
            </div>
          ) : null}
        </CameraView>
        {phase === "capturing" ? (
          <p className="mt-4 text-center text-lg font-semibold" aria-live="polite">{hint}</p>
        ) : null}
        <div className="mt-4 flex justify-center gap-1.5" aria-label={`${samples.length} of ${PROMPTS.length} samples`}>
          {PROMPTS.map((_, i) => (
            <span key={i} className={`h-2 w-10 rounded-full ${i < samples.length ? "bg-brand" : "bg-white/10"}`} />
          ))}
        </div>
      </Panel>

      <Panel title={`Register ${name}`}>
        <ol className="grid list-decimal gap-2 pl-5 text-sm text-muted">
          <li>Only the teacher should sit in front of the camera, in good light, without a mask or sunglasses.</li>
          <li>Press Start and ask them to follow the prompts. 5 samples are captured automatically.</li>
          <li>Press Save. Only a numeric face template is stored, not the photos.</li>
        </ol>
        {registered && phase === "idle" ? (
          <div className="mt-4"><Alert tone="brand">A face is already registered. Capturing again will replace it.</Alert></div>
        ) : null}
        {cam.error ? <div className="mt-4"><Alert>{cam.error}</Alert></div> : null}
        {error ? <div className="mt-4"><Alert>{error}</Alert></div> : null}

        <label className="mt-5 flex items-start gap-3 rounded-xl border border-line p-3 text-sm">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-[var(--brand)]" disabled={phase !== "idle"} />
          <span>{name} has agreed that a face template is stored and used only to mark their attendance.</span>
        </label>

        <div className="mt-5 flex flex-wrap gap-2">
          {phase === "idle" ? (
            <button type="button" className={btn.primary} disabled={!consent} onClick={start}>
              <Camera className="size-4" aria-hidden="true" /> Start camera
            </button>
          ) : null}
          {phase === "loading" || phase === "capturing" ? (
            <button type="button" className={btn.secondary} onClick={cancel}>Cancel</button>
          ) : null}
          {phase === "review" || phase === "saving" ? (
            <>
              <button type="button" className={btn.primary} onClick={save} disabled={phase === "saving"}>
                <Save className="size-4" aria-hidden="true" /> {phase === "saving" ? "Saving…" : "Save face"}
              </button>
              <button type="button" className={btn.secondary} onClick={start} disabled={phase === "saving"}>
                <RotateCcw className="size-4" aria-hidden="true" /> Capture again
              </button>
            </>
          ) : null}
          {registered && phase === "idle" ? (
            <button type="button" className={btn.danger} onClick={remove}>
              <Trash2 className="size-4" aria-hidden="true" /> Delete face
            </button>
          ) : null}
        </div>
      </Panel>
    </div>
  );
}
