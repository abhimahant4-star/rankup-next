import type { Metadata } from "next";
import { readJson } from "@/lib/content";
import { abs, breadcrumbLd, pageMetadata } from "@/lib/seo";
import { Badge, Button, Container, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GalleryGrid, type GalleryImage } from "@/components/sections/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";

const { images } = readJson<{ images: GalleryImage[] }>("gallery.json");

// The collage at the top. A photo that is removed from the gallery is simply left out.
const FEATURED = ["completion-certificates-4307", "award-presented", "new-one", "group-photo-at-ganga", "newthree"];
const featured = FEATURED.flatMap((name) => images.find((i) => i.src.includes(name)) ?? []);
const rest = images.filter((i) => !featured.includes(i));

// Photos are sorted by their description, so new ones added with scripts/gallery.mjs land in the right section.
const groupOf = (i: GalleryImage) =>
  i.category ? "certificates" : /seminar|college|event|award/i.test(i.alt) ? "events" : /birthday|festive|celebrat|office/i.test(i.alt) ? "team" : "classroom";

const sections = (
  [
    { id: "classroom", title: "In the classroom", text: "Small batches, practical work and one-to-one help from trainers.", layout: "rows" },
    { id: "certificates", title: "Certificate wall", text: "Students who completed their course with us.", layout: "wall" },
    { id: "events", title: "Seminars and events", text: "Career talks at colleges and industry events.", layout: "rows" },
    { id: "team", title: "Celebrations and team", text: "Birthdays, festivals and everyday life at the institute.", layout: "rows" },
  ] as const
)
  .map((s) => ({ ...s, images: rest.filter((i) => groupOf(i) === s.id) }))
  .filter((s) => s.images.length);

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
      <section className="pb-8 pt-28 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Badge>Gallery</Badge>
              <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
                Life at <span className="text-gradient">Rank Up Digitaly</span>
              </h1>
            </div>
            <p className="max-w-sm text-muted lg:pb-2">Real photos of our students, classes and events. Tap any photo to see it larger.</p>
          </div>
          <div className="mt-10">
            <GalleryGrid images={featured} layout="feature" />
          </div>
          <nav aria-label="Gallery sections" className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-brand hover:text-brand sm:px-5">
                {s.title} <span className="text-muted">{s.images.length}</span>
              </a>
            ))}
          </nav>
        </Container>
      </section>
      {sections.map((s) => (
        <Section key={s.id} id={s.id} className="!py-10 sm:!py-14">
          <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
          <p className="mb-8 mt-2 text-muted">{s.text}</p>
          <GalleryGrid images={s.images} layout={s.layout} />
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
