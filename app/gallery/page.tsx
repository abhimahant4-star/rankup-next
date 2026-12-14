import type { Metadata } from "next";
import { readJson } from "@/lib/content";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { Badge, Button, Container, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GalleryGrid, type GalleryImage } from "@/components/sections/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";

const { images } = readJson<{ images: GalleryImage[] }>("gallery.json");

const sections = [
  { id: "certification", title: "Certification", text: "Students receiving their course completion certificates.", images: images.filter((i) => i.category === "certification") },
  { id: "moments", title: "Classroom & Events", text: "Practical classes, college seminars and celebrations.", images: images.filter((i) => !i.category) },
];

export const metadata: Metadata = pageMetadata(
  {
    title: "Gallery | Classroom, Students & Events - Rank Up Digitaly",
    description: "See inside Rank Up Digitaly: photos of our classrooms, practical sessions, student batches, counselling and certificates in Mohali.",
  },
  "/gallery",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="pb-4 pt-36 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <Badge>Gallery</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
            Life at <span className="text-gradient">Rank Up Digitaly</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">Real photos from our classrooms, practical sessions and student moments. Tap any photo to see it larger.</p>
          <nav aria-label="Gallery sections" className="mt-7 flex flex-wrap gap-3">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                {s.title} <span className="text-muted">{s.images.length}</span>
              </a>
            ))}
          </nav>
        </Container>
      </section>
      {sections.map((s) => (
        <Section key={s.id} id={s.id} className="scroll-mt-20 !py-10 sm:!py-14">
          <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
          <p className="mb-8 mt-2 text-muted">{s.text}</p>
          <GalleryGrid images={s.images} />
        </Section>
      ))}
      <Section className="!pt-6">
        <div className="text-center" data-reveal>
          <h2 className="text-2xl font-bold sm:text-3xl">Want to see it in person?</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">Visit us and attend a free demo class before you decide.</p>
          <div className="mt-6 flex justify-center">
            <Button href="/contact-us">Book a Free Demo</Button>
          </div>
        </div>
      </Section>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Rank Up Digitaly Gallery",
          url: abs("/gallery"),
          image: images.map((i) => ({ "@type": "ImageObject", contentUrl: abs(i.src), caption: i.alt })),
        }}
      />
    </>
  );
}
