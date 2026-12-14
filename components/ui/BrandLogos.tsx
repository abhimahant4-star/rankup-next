import type { ReactNode } from "react";
import { brandsIn } from "@/lib/brands";

function Logo({ id, size }: { id: string; size: string }) {
  return (
    // Plain <img>: tiny static SVGs. The brand name is always in the text beside it, so alt is empty.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/logos/${id}.svg`} alt="" width={24} height={24} loading="lazy" decoding="async" className={`${size} shrink-0 object-contain`} />
  );
}

/** Official logos of the brands named in `text`; renders nothing when there are none. */
export function BrandLogos({ text, size = "size-[18px]", max = 4, className = "" }: { text: string; size?: string; max?: number; className?: string }) {
  const ids = brandsIn(text).slice(0, max);
  if (!ids.length) return null;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 ${className}`} aria-hidden="true">
      {ids.map((id) => (
        <Logo key={id} id={id} size={size} />
      ))}
    </span>
  );
}

/** A single brand logo by id, for places that list brands directly. */
export function BrandLogo({ id, size = "size-8" }: { id: string; size?: string }) {
  return <Logo id={id} size={size} />;
}

const TILE = "inline-grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-white/[0.06]";

/** Card icon: logo tiles for the brands named in the title, or `children` (the normal icon) when there are none. */
export function BrandTiles({ title, max = 4, children }: { title: string; max?: number; children: ReactNode }) {
  const ids = brandsIn(title).slice(0, max);
  if (!ids.length) return children;
  return (
    <span className="flex shrink-0 flex-wrap gap-2" aria-hidden="true">
      {ids.map((id) => (
        <span key={id} className={TILE}>
          <Logo id={id} size="size-7" />
        </span>
      ))}
    </span>
  );
}

/** Logos of brands mentioned in a card's text but not already shown for its title. */
export function TextLogos({ title = "", text, className = "" }: { title?: string; text: string; className?: string }) {
  const shown = new Set(brandsIn(title));
  const ids = brandsIn(text).filter((id) => !shown.has(id)).slice(0, 6);
  if (!ids.length) return null;
  return (
    <span className={`flex flex-wrap items-center gap-2 ${className}`} aria-hidden="true">
      {ids.map((id) => (
        <Logo key={id} id={id} size="size-6" />
      ))}
    </span>
  );
}
