"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type GalleryImage = { src: string; thumb: string; alt: string; width: number; height: number; category?: "certification" };

/** Photo grid with a full-screen viewer (native <dialog>: Escape closes it and focus returns to the photo). */
export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);
  const current = images[index];
  const round = "grid size-12 place-items-center rounded-full border border-line-strong bg-black/70 text-text transition-colors hover:border-brand hover:text-brand";

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4" data-stagger>
        {images.map((img, i) => (
          <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              aria-label={`Open photo: ${img.alt}`}
              onClick={() => {
                setIndex(i);
                ref.current?.showModal();
              }}
              className="card card-hover group block w-full overflow-hidden"
            >
              <Image src={img.thumb} alt={img.alt} width={img.width} height={img.height} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-label="Photo viewer"
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-4 text-text backdrop:bg-black/80"
      >
        <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4">
          <Image src={current.src} alt={current.alt} width={current.width} height={current.height} className="pointer-events-auto min-h-0 w-auto max-w-full flex-shrink rounded-2xl object-contain" />
          <div className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-4">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={round}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <p className="text-center text-sm" aria-live="polite">
              {current.alt}
              <span className="mt-0.5 block text-xs text-muted">
                {index + 1} of {images.length}
              </span>
            </p>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={round}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <button type="button" aria-label="Close photo viewer" onClick={() => ref.current?.close()} className={`${round} fixed right-4 top-4`}>
          <X className="size-5" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
