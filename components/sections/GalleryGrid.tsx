"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export type GalleryImage = { src: string; thumb: string; alt: string; width: number; height: number; category?: "certification" };

/**
 * How the photos are arranged:
 * - masonry: columns, each photo in its own shape (home page)
 * - feature: a collage of five photos, the first one large
 * - rows: full-width rows of equal height, photos uncropped
 * - wall: equal cards; only the first WALL_SHOWN until "Show all" is pressed
 */
type Layout = "masonry" | "feature" | "rows" | "wall";

const WALL_SHOWN = 10;
const LIST: Record<Layout, string> = {
  masonry: "columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4",
  feature: "grid grid-cols-2 gap-3 sm:gap-4 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2",
  // Photos grow to fill their row, up to --grow times, so a photo alone on the last row does not become huge.
  rows: "flex flex-wrap gap-3 [--grow:1.6] [--row:150px] sm:gap-4 sm:[--grow:1.35] sm:[--row:220px] lg:[--row:250px]",
  wall: "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5",
};
const ITEM: Record<Layout, string> = {
  masonry: "mb-3 break-inside-avoid sm:mb-4",
  feature: "aspect-square first:col-span-2 first:aspect-[4/3] lg:aspect-auto lg:first:row-span-2 lg:first:aspect-auto",
  rows: "",
  wall: "aspect-[4/5]",
};

/** Photo grid with a full-screen viewer (native <dialog>: Escape closes it and focus returns to the photo). */
export function GalleryGrid({ images, layout = "masonry" }: { images: GalleryImage[]; layout?: Layout }) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [all, setAll] = useState(false);
  const step = (by: number) => setIndex((i) => (i + by + images.length) % images.length);
  const current = images[index];
  const round = "grid size-12 place-items-center rounded-full border border-line-strong bg-black/70 text-text transition-colors hover:border-brand hover:text-brand";
  const folded = layout === "wall" && !all && images.length > WALL_SHOWN;
  const cropped = layout === "feature" || layout === "wall";

  return (
    <>
      <ul className={LIST[layout]} data-stagger>
        {images.map((img, i) => {
          const ratio = img.width / img.height;
          return (
            <li
              key={img.src}
              className={`${ITEM[layout]} ${folded && i >= WALL_SHOWN ? "hidden" : ""}`}
              style={layout === "rows" ? { flex: `${ratio} 1 calc(var(--row) * ${ratio})`, maxWidth: `calc(var(--row) * var(--grow) * ${ratio})`, aspectRatio: ratio } : undefined}
            >
              <button
                type="button"
                aria-label={`Open photo: ${img.alt}`}
                onClick={() => {
                  setIndex(i);
                  ref.current?.showModal();
                }}
                className="group relative block size-full overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-brand hover:shadow-[0_0_36px_-8px_rgba(57,255,20,0.55)] focus-visible:border-brand"
              >
                <picture>
                  {/* On phones the large photo is shown small, so the thumbnail is enough. */}
                  {layout === "feature" && i === 0 ? <source media="(max-width: 639px)" srcSet={img.thumb} /> : null}
                <Image
                  // The large photo needs the full file; every other tile is small enough for the thumbnail.
                  src={layout === "feature" && i === 0 ? img.src : img.thumb}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading={layout === "feature" ? "eager" : "lazy"}
                  fetchPriority={layout === "feature" && i === 0 ? "high" : undefined}
                  className={`w-full transition-transform duration-500 group-hover:scale-105 ${layout === "masonry" ? "h-auto" : "h-full object-cover"} ${cropped ? "object-[50%_35%]" : ""}`}
                />
                </picture>
                {/* Darkens the bright photos a little to suit the page, and clears on hover. */}
                <span className="absolute inset-0 bg-black/15 transition-opacity duration-300 group-hover:opacity-0" aria-hidden="true" />
                {layout === "feature" || layout === "rows" ? (
                  <span
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3.5 pt-12 text-left text-sm font-medium text-white transition-opacity duration-300 ${
                      layout === "feature" ? "hidden sm:block" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    }`}
                    aria-hidden="true"
                  >
                    {img.alt}
                  </span>
                ) : (
                  <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/70 text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
                    <Expand className="size-4" />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {folded ? (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setAll(true)} className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-6 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
            Show all {images.length} photos
          </button>
        </div>
      ) : null}

      <dialog
        ref={ref}
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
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
