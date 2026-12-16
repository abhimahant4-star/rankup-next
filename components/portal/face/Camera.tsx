"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Opens the front camera; stops it on unmount. */
export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState("");
  const [on, setOn] = useState(false);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setOn(false);
  }, []);

  const start = useCallback(async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("This browser cannot open the camera. Use Chrome, Edge or Safari over https.");
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      const v = videoRef.current!;
      v.srcObject = stream;
      await v.play();
      setOn(true);
      return true;
    } catch (e) {
      const name = (e as DOMException).name;
      setError(
        name === "NotAllowedError"
          ? "Camera permission was denied. Allow the camera for this site in your browser settings, then try again."
          : name === "NotFoundError"
            ? "No camera found on this device."
            : name === "NotReadableError"
              ? "The camera is being used by another app. Close it and try again."
              : "Could not open the camera.",
      );
      return false;
    }
  }, []);

  useEffect(() => stop, [stop]);
  return { videoRef, start, stop, on, error };
}

/** Mirrored camera view with an oval face guide. */
export function CameraView({
  videoRef,
  on,
  tone = "muted",
  children,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  on: boolean;
  tone?: "muted" | "brand" | "red" | "amber";
  children?: ReactNode;
}) {
  const ring = { muted: "border-white/40", brand: "border-brand", red: "border-red-500", amber: "border-amber-300" }[tone];
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-black">
      <video ref={videoRef} playsInline muted className={`size-full -scale-x-100 object-cover ${on ? "" : "invisible"}`} />
      {on ? (
        <div className={`pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-4 transition-colors ${ring}`} aria-hidden="true" />
      ) : null}
      {children}
    </div>
  );
}
