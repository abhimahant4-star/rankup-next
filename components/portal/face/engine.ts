"use client";

import { eyeAspect, yawOf, type Frame } from "@/lib/liveness";

type FaceApi = typeof import("@vladmandic/face-api");
let ready: Promise<FaceApi> | null = null;

/** Loads face-api.js and its three models (~7 MB, cached by the browser after the first time). */
export function loadFaceApi() {
  ready ??= (async () => {
    const faceapi = await import("@vladmandic/face-api");
    // The bundled TensorFlow.js has these at runtime; the package types leave them out.
    const tf = faceapi.tf as unknown as { setBackend(name: string): Promise<boolean>; ready(): Promise<void> };
    try {
      await tf.setBackend("webgl");
    } catch {
      /* falls back to the CPU backend */
    }
    await tf.ready();
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri("/face-models"),
      faceapi.nets.faceLandmark68Net.loadFromUri("/face-models"),
      faceapi.nets.faceRecognitionNet.loadFromUri("/face-models"),
    ]);
    return faceapi;
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

export type Analysis = {
  /** Faces in view. Anything but 1 is refused. */
  count: number;
  frame?: Omit<Frame, "t">;
  /** Face box as a share of the video size (0–1), for "come closer" hints. */
  size?: number;
};

const round = (n: number) => Math.round(n * 1e5) / 1e5;

/** Detects faces in the current video frame and, if exactly one, returns its embedding, eye openness and head turn. */
export async function analyse(faceapi: FaceApi, video: HTMLVideoElement): Promise<Analysis> {
  const res = await faceapi
    .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 416, scoreThreshold: 0.45 }))
    .withFaceLandmarks()
    .withFaceDescriptors();
  if (res.length !== 1) return { count: res.length };
  const r = res[0];
  const lm = r.landmarks;
  const le = lm.getLeftEye();
  const re = lm.getRightEye();
  return {
    count: 1,
    size: r.detection.box.width / (video.videoWidth || 1),
    frame: {
      descriptor: Array.from(r.descriptor, round),
      ear: round((eyeAspect(le) + eyeAspect(re)) / 2),
      yaw: round(yawOf(le, re, lm.getNose()[3])),
      score: round(r.detection.score),
    },
  };
}
