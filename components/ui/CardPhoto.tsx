import Image from "next/image";
import { hasPhoto, PHOTO_ALT, type PhotoId } from "@/lib/photos";

/** Photo strip at the top of a card. Renders nothing when the photo file is not available. */
export function CardPhoto({ id, className = "" }: { id?: PhotoId; className?: string }) {
  if (!hasPhoto(id)) return null;
  return (
    <div className={`relative aspect-[16/9] overflow-hidden border-b border-line ${className}`}>
      <Image src={`/photos/${id}.webp`} alt={PHOTO_ALT[id]} width={800} height={450} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a100a] via-transparent to-transparent" aria-hidden="true" />
    </div>
  );
}
