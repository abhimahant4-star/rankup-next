import Image from "next/image";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { readJson } from "@/lib/content";
import { GalleryGrid, type GalleryImage } from "./GalleryGrid";
import { BrandLogo } from "@/components/ui/BrandLogos";
import { Badge, Button, Rich, Section, SectionHeader, StatGrid } from "@/components/ui/primitives";

// Logos in the scrolling tools strip under "Our Work".
const TOOL_LOGOS = [
  "google-ads", "meta", "google-analytics", "instagram", "facebook", "shopify", "html5", "css3", "javascript", "react",
  "nextjs", "nodejs", "mongodb", "php", "python", "figma", "photoshop", "illustrator", "canva", "openai", "claude", "gemini",
];

type Testimonials = {
  badge: string;
  title: string;
  text: string;
  featured: { initials: string; name: string; role: string; text: string }[];
  items: { initials: string; name: string; role: string; text: string; course?: string }[];
  stats: { value: string; label: string }[];
};
type OurWork = {
  title: string;
  text: string;
  stats: { value: string; label: string }[];
  projects: { link?: string; badge: string; title: string; service: string; text: string; image: string }[];
};

const sizes: Record<string, [number, number]> = {
  "/images/firstwork.webp": [1400, 680],
  "/images/college-universe.webp": [1400, 680],
  "/images/a1pro.webp": [1400, 669],
  "/images/strat-up.webp": [1400, 674],
  "/images/bloodcare.webp": [1400, 678],
  "/images/corprote.webp": [1400, 668],
};

export function Testimonials() {
  const t = readJson<Testimonials>("testimonials.json");
  const all: Testimonials["items"] = [...t.featured, ...t.items];
  return (
    <Section id="testimonials">
      <SectionHeader badge={t.badge} title={t.title} subtitle={t.text} />
      <div className="swipe gap-5 sm:columns-2 lg:columns-3" data-stagger>
        {all.map((r) => (
          <figure key={r.name} className="card card-hover mb-5 flex break-inside-avoid flex-col p-5 sm:block sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-brand" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <Quote className="size-6 text-brand/40" aria-hidden="true" />
            </div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-text/90">“{r.text}”</blockquote>
            <figcaption className="mt-auto flex flex-wrap items-center gap-3 pt-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/15 font-display text-sm font-bold text-brand">{r.initials}</span>
              <span className="min-w-32 flex-1">
                <span className="block font-semibold">{r.name}</span>
                <span className="block text-xs text-muted">{r.role}</span>
              </span>
              {r.course ? <span className="shrink-0 whitespace-nowrap rounded-full border border-line px-2.5 py-1 text-xs text-muted">{r.course}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <StatGrid stats={t.stats.slice(0, 4)} className="mt-6 sm:mt-10" />
      <p className="sr-only">
        {t.stats[4]?.value} {t.stats[4]?.label}
      </p>
    </Section>
  );
}

export function OurWork() {
  const w = readJson<OurWork>("our-work.json");
  return (
    <Section id="our-work">
      <SectionHeader badge="Portfolio" title={w.title} subtitle={w.text} />
      <div className="mx-auto mb-6 grid max-w-3xl grid-cols-3 gap-2 sm:mb-10 sm:gap-3" data-stagger>
        {w.stats.map((s) => (
          <div key={s.label} className="card px-2 py-4 text-center sm:p-4">
            <span className="block font-display text-2xl font-bold text-brand sm:text-3xl" data-count={s.value}>
              {s.value}
            </span>
            <span className="mt-1 block text-xs leading-snug text-muted sm:text-sm">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="swipe grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {w.projects.map((p) => {
          const src = p.image.replace(/\s+/g, "-").replace(/\.(png|jpe?g)$/, ".webp");
          const [width, height] = sizes[src] ?? [1400, 680];
          const inner = (
            <>
              <div className="relative overflow-hidden rounded-t-[19px] border-b border-line">
                <Image src={src} alt={`${p.title} — ${p.service}`} width={width} height={height} loading="lazy" className="aspect-[2/1] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-brand">{p.badge}</span>
              </div>
              <div className="p-5">
                <h3 className="flex items-start justify-between gap-2 text-lg font-bold">
                  {p.title}
                  {p.link ? <ArrowUpRight className="size-5 shrink-0 text-brand" aria-hidden="true" /> : null}
                </h3>
                <p className="mt-1 text-sm font-medium text-accent">{p.service}</p>
                <p className="mt-3 text-sm text-muted">{p.text}</p>
              </div>
            </>
          );
          return p.link ? (
            <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" className="card card-hover group block">
              {inner}
            </a>
          ) : (
            <article key={p.title} className="card card-hover group">
              {inner}
            </article>
          );
        })}
      </div>
      <div className="marquee mt-6 sm:mt-10 overflow-hidden" aria-hidden="true">
        <div className="marquee-track items-center gap-12 pr-12">
          {[...TOOL_LOGOS, ...TOOL_LOGOS].map((id, i) => (
            <BrandLogo key={i} id={id} size="size-10" />
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Short photo preview on the home and course pages; the full set is on /gallery. */
export function Gallery({ badge, title }: { badge?: string; title?: string }) {
  const { images } = readJson<{ images: GalleryImage[] }>("gallery.json");
  return (
    <Section id="gallery">
      <SectionHeader badge={badge ?? "digital showcase"} title={title ?? "High-Tech <span>Gallery</span> • Moments of Excellence"} />
      <GalleryGrid images={images.slice(0, 8)} />
      <div className="mt-8 flex justify-center">
        <Button href="/gallery">View Full Gallery</Button>
      </div>
    </Section>
  );
}

export function Tagline({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="py-10 text-center" data-reveal>
      <Badge>Rank Up Digitaly</Badge>
      <Rich as="p" html={text} className="mt-4 font-display text-xl font-semibold text-text/90 sm:text-2xl" />
    </div>
  );
}
