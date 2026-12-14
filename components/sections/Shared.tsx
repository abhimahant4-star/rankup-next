import Image from "next/image";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { readJson } from "@/lib/content";
import { BrandLogo } from "@/components/ui/BrandLogos";
import { Badge, Rich, Section, SectionHeader, StatGrid } from "@/components/ui/primitives";

// Logos in the scrolling tools strip under "Our Work".
const TOOL_LOGOS = [
  "google-ads", "meta", "google-analytics", "instagram", "facebook", "wordpress", "shopify", "html5", "css3", "javascript", "react",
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
type Gallery = { images: { src: string; alt: string }[] };

const sizes: Record<string, [number, number]> = {
  "/images/firstwork.webp": [1400, 680],
  "/images/a1pro.webp": [1400, 669],
  "/images/strat-up.webp": [1400, 674],
  "/images/bloodcare.webp": [1400, 678],
  "/images/corprote.webp": [1400, 668],
};

// Real pixel sizes of the compressed gallery images (prevents layout shift).
const GALLERY_SIZES: Record<string, [number, number]> = {
  "/images/one.jpeg": [1200, 1600],
  "/images/two.jpeg": [1250, 1600],
  "/images/three.jpeg": [1370, 1600],
  "/images/four.jpeg": [1400, 1575],
  "/images/five.jpeg": [1400, 1491],
  "/images/newone.jpeg": [1280, 960],
  "/images/newtwo.jpeg": [960, 1280],
  "/images/newthree.jpeg": [960, 1280],
  "/images/newfour.jpeg": [1280, 960],
  "/images/new-one.jpg": [1400, 1867],
  "/images/new-two.jpg": [1400, 1867],
  "/images/new-three.jpg": [1400, 1867],
  "/images/new-four.jpg": [1400, 1744],
};

export function Testimonials() {
  const t = readJson<Testimonials>("testimonials.json");
  const all: Testimonials["items"] = [...t.featured, ...t.items];
  return (
    <Section id="testimonials">
      <SectionHeader badge={t.badge} title={t.title} subtitle={t.text} />
      <div className="columns-1 gap-5 md:columns-2 lg:columns-3" data-stagger>
        {all.map((r) => (
          <figure key={r.name} className="card card-hover mb-5 break-inside-avoid p-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-brand" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <Quote className="size-6 text-brand/40" aria-hidden="true" />
            </div>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-text/90">“{r.text}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-brand/15 font-display text-sm font-bold text-brand">{r.initials}</span>
              <span>
                <span className="block font-semibold">{r.name}</span>
                <span className="block text-xs text-muted">{r.role}</span>
              </span>
              {r.course ?<span className="ml-auto rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">{r.course}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <StatGrid stats={t.stats.slice(0, 4)} className="mt-10" />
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
      <div className="mx-auto mb-10 grid max-w-3xl grid-cols-3 gap-3" data-stagger>
        {w.stats.map((s) => (
          <div key={s.label} className="card p-4 text-center">
            <span className="block font-display text-2xl font-bold text-brand sm:text-3xl" data-count={s.value}>
              {s.value}
            </span>
            <span className="text-xs text-muted sm:text-sm">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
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
      <div className="marquee mt-10 overflow-hidden" aria-hidden="true">
        <div className="marquee-track items-center gap-12 pr-12">
          {[...TOOL_LOGOS, ...TOOL_LOGOS].map((id, i) => (
            <BrandLogo key={i} id={id} size="size-10" />
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Gallery({ badge, title }: { badge?: string; title?: string }) {
  const g = readJson<Gallery>("gallery.json");
  return (
    <Section id="gallery">
      <SectionHeader badge={badge ?? "digital showcase"} title={title ?? "High-Tech <span>Gallery</span> • Moments of Excellence"} />
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4" data-stagger>
        {g.images.map((img, i) => (
          <figure key={img.src} className="card mb-4 break-inside-avoid overflow-hidden p-0">
            <Image
              src={img.src.replace(/\.(jpe?g|png)$/, ".webp")}
              alt={img.alt || `Rank Up Digitaly students and events ${i + 1}`}
              width={GALLERY_SIZES[img.src]?.[0] ?? 1200}
              height={GALLERY_SIZES[img.src]?.[1] ?? 1600}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              loading="lazy"
              className="h-auto w-full transition-transform duration-500 hover:scale-105"
            />
          </figure>
        ))}
      </div>
    </Section>
  );
}

export function Tagline({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="py-10 text-center" data-reveal>
      <Badge className="text-[11px]">Rank Up Digitaly</Badge>
      <Rich as="p" html={text} className="mt-4 font-display text-xl font-semibold text-text/90 sm:text-2xl" />
    </div>
  );
}
