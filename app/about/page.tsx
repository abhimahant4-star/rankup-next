import type { Metadata } from "next";
import { ArrowUpRight, Award, MonitorPlay, Briefcase, MapPin, Navigation, Phone, Trophy } from "lucide-react";
import Link from "next/link";
import { readJson } from "@/lib/content";
import { BRANCHES, COURSES, LANGUAGES, SITE } from "@/lib/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import type { Meta } from "@/lib/types";
import { Badge, Button, Chip, Container, Rich, Section } from "@/components/ui/primitives";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { photoFor, type PhotoId } from "@/lib/photos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { OurWork, Tagline } from "@/components/sections/Shared";

type About = {
  meta: Meta;
  hero: { eyebrow: string; line1: string; line2: string; text: string; marquee: string[]; stats: { value: string; label: string }[] };
  mission: { label: string; title: string; cards: { title: string; paragraphs: string[] }[] };
  values: { label: string; title: string; items: { number: string; title: string; text: string }[] };
  founder: {
    heading: { label: string; title: string };
    initials: string;
    role: string;
    badge: string;
    label: string;
    name: string;
    title: string;
    bio: string[];
    quote: string;
    quoteSource: string;
    tags: string[];
  };
  team: { label: string; title: string; members: { initials: string; name: string; role: string; bio: string }[] };
  courses: {
    label: string;
    title: string;
    text?: string;
    items: { duration: string; number: string; title: string; text: string; tags: string[] }[];
    why: { title: string; text: string }[];
  };
  reviews: { label: string; title: string; items: { stars: string; text: string; author: string; tag: string }[] };
  cta: { label: string; title: string; text: string; buttons: { label: string; href: string }[]; info: string[] };
};

const about = readJson<About>("about.json");

export const metadata: Metadata = pageMetadata(about.meta, "/about");

const COURSE_LINKS = [
  "/courses/best-full-stack-web-development-course-in-chandigarh",
  "/courses/best-digital-marketing-course-in-chandigarh",
  "/courses/ui-ux-design-course-in-chandigarh",
];
const MISSION_PHOTOS: PhotoId[] = ["own-office", "own-students"];
const VALUE_PHOTOS: PhotoId[] = ["own-practice", "seo", "own-guidance", "own-class", "own-batch"];
const WHY_PHOTOS: PhotoId[] = ["lead-generation", "training", "own-certificate", "own-counselling"];
const WHY_ICONS = [Trophy, MonitorPlay, Award, Briefcase];

/** All three branches. Mohali is the main institute; its courses are the main course pages. */
const ALL_BRANCHES: { city: string; tag: string; address: string; note: string; photo: PhotoId; courses: number; href: string; cta: string; external?: boolean }[] = [
  {
    city: "Mohali",
    tag: "Main Branch",
    address: `${SITE.address.street}, Mohali, Punjab`,
    note: "Serving Chandigarh, Mohali and the Tricity",
    photo: "own-office",
    courses: COURSES.length + LANGUAGES.length,
    href: "https://www.google.com/maps/search/?api=1&query=Rank+Up+Digitaly+Sohana+Mohali",
    cta: "Get Directions",
    external: true,
  },
  ...BRANCHES.map((b) => ({
    city: b.city,
    tag: "Branch",
    address: `${b.city}, Punjab ${b.postalCode}`,
    note: `Serving ${b.city} and nearby towns`,
    photo: `branch-${b.key}` as PhotoId,
    courses: b.courses.length,
    href: b.hub,
    cta: `Explore ${b.city} Branch`,
  })),
];

function Head({ label, title, center }: { label: string; title: string; center?: boolean }) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`} data-reveal>
      <Badge>{label}</Badge>
      <Rich as="h2" html={title} className="mt-4 font-display text-4xl font-bold sm:text-5xl" />
    </div>
  );
}

export default function AboutPage() {
  const { hero, mission, values, founder, team, courses, reviews, cta } = about;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-36 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <Badge>{hero.eyebrow}</Badge>
          <h1 className="mt-6 font-display text-[clamp(3.5rem,12vw,10rem)] font-bold leading-[0.9] tracking-tight">
            <span className="block">{hero.line1}</span>
            <span className="block text-transparent [-webkit-text-stroke:2px_var(--brand)]">{hero.line2}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted sm:text-xl">{hero.text}</p>
        </Container>
        <div className="marquee mt-14 overflow-hidden border-y border-line bg-black/40 py-5">
          <ul className="marquee-track gap-10 pr-10">
            {[...hero.marquee, ...hero.marquee].map((m, i) => (
              <li key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-semibold" aria-hidden={i >= hero.marquee.length}>
                <span className="flex items-center gap-3">
                  <BrandLogos text={m} size="size-6" />
                  {m}
                </span>
                <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
        <Container>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4" data-reveal>
            {hero.stats.map((s) => (
              <div key={s.label} className="bg-surface px-4 py-8 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold text-brand sm:text-5xl" data-count={s.value}>
                    {s.value}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section>
        <Head label={mission.label} title={mission.title} />
        <div className="grid gap-6 lg:grid-cols-2" data-stagger>
          {mission.cards.map((c, i) => (
            <article key={c.title} className="card group overflow-hidden">
              <CardPhoto id={MISSION_PHOTOS[i]} className="aspect-[21/9]" />
              <div className="p-8">
              <h3 className="text-2xl font-bold text-brand">{c.title}</h3>
              <div className="mt-4 grid gap-4 text-muted">
                {c.paragraphs.map((p) => (
                  <Rich key={p} as="p" html={p} />
                ))}
              </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <Head label={values.label} title={values.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {values.items.map((v, i) => (
            <article key={v.title} className="card card-hover group overflow-hidden">
              <CardPhoto id={VALUE_PHOTOS[i]} />
              <div className="p-6">
              <span className="font-display text-4xl font-bold text-brand/40">{v.number}</span>
              <h3 className="mt-3 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="founder">
        <Head label={founder.heading.label} title={founder.heading.title} />
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="card relative grid aspect-square place-items-center overflow-hidden border-line-strong" data-reveal>
            <div className="bg-grid absolute inset-0" aria-hidden="true" />
            <div className="absolute size-2/3 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
            <div className="relative text-center">
              <span className="font-display text-8xl font-bold text-brand">{founder.initials}</span>
              <p className="mt-2 font-mono text-xs text-muted">{founder.role}</p>
            </div>
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-brand-ink">{founder.badge}</span>
          </div>
          <div data-reveal>
            <Badge>{founder.label}</Badge>
            <h3 className="mt-4 text-4xl font-bold">{founder.name}</h3>
            <p className="mt-1 font-mono text-sm text-accent">{founder.title}</p>
            <div className="mt-6 grid gap-4 text-muted">
              {founder.bio.map((b) => (
                <Rich key={b} as="p" html={b} />
              ))}
            </div>
            <figure className="card mt-6 border-l-2 border-l-brand p-6">
              <blockquote className="text-lg italic text-text/90">{founder.quote}</blockquote>
              <figcaption className="mt-3 text-sm text-muted">{founder.quoteSource}</figcaption>
            </figure>
            <ul className="mt-6 flex flex-wrap gap-2">
              {founder.tags.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="team">
        <Head label={team.label} title={team.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {team.members.map((m) => (
            <article key={m.name} className="card card-hover p-6">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand/15 font-display text-lg font-bold text-brand">{m.initials}</span>
              <h3 className="mt-4 text-lg font-bold">{m.name}</h3>
              <p className="text-sm font-medium text-accent">{m.role}</p>
              <p className="mt-3 text-sm text-muted">{m.bio}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="courses">
        <Head label={courses.label} title={courses.title} />
        {courses.text ? <p className="-mt-6 mb-10 max-w-2xl text-muted">{courses.text}</p> : null}
        <div className="grid gap-5 lg:grid-cols-3" data-stagger>
          {courses.items.map((c, i) => (
            <Link key={c.title} href={COURSE_LINKS[i] ?? "/"} className="card card-hover group flex flex-col overflow-hidden">
              <CardPhoto id={photoFor(c.title)} />
              <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-muted">{c.number}</span>
                <span className="rounded-full border border-line px-2.5 py-1 text-brand">{c.duration}</span>
              </div>
              <h3 className="mt-4 flex items-start justify-between gap-2 text-2xl font-bold">
                {c.title}
                <ArrowUpRight className="size-6 shrink-0 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </h3>
              <p className="mt-3 flex-1 text-sm text-muted">{c.text}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <li key={t} className="flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-xs text-brand">
                    <BrandLogos text={t} size="size-3.5" />
                    {t}
                  </li>
                ))}
              </ul>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {courses.why.map((w, i) => {
            const I = WHY_ICONS[i] ?? Award;
            return (
              <article key={w.title} className="card group overflow-hidden">
                <CardPhoto id={WHY_PHOTOS[i]} />
                <div className="p-5">
                <I className="size-6 text-brand" aria-hidden="true" />
                <h3 className="mt-3 font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-muted">{w.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="branches">
        <Head label="Our Branches" title="Learn at a branch <span>near you</span>" />
        <div className="grid gap-5 lg:grid-cols-3" data-stagger>
          {ALL_BRANCHES.map((b) => (
            <article key={b.city} className="card group flex flex-col overflow-hidden">
              <CardPhoto id={b.photo} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-2xl font-bold">
                    <MapPin className="size-6 text-accent" aria-hidden="true" />
                    {b.city}
                  </h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${b.tag === "Main Branch" ? "bg-brand text-brand-ink" : "border border-accent/50 text-accent"}`}>{b.tag}</span>
                </div>
                <p className="mt-4 text-sm text-text/90">{b.address}</p>
                <p className="mt-1 text-sm text-muted">{b.note}</p>
                <ul className="mt-5 grid gap-2 text-sm text-muted">
                  <li className="flex items-center gap-2">
                    <Award className="size-4 text-brand" aria-hidden="true" /> {b.courses} practical courses
                  </li>
                  <li>
                    <a href={SITE.phoneHref} className="flex min-h-11 items-center gap-2 hover:text-brand">
                      <Phone className="size-4 text-brand" aria-hidden="true" /> {SITE.phone}
                    </a>
                  </li>
                </ul>
                <div className="mt-auto pt-6">
                  {b.external ? (
                    <a href={b.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-ink transition-shadow hover:shadow-[0_0_28px_-4px_rgba(57,255,20,0.8)]">
                      <Navigation className="size-4" aria-hidden="true" /> {b.cta}
                    </a>
                  ) : (
                    <Button href={b.href}>{b.cta}</Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <OurWork />

      <Section>
        <Head label={reviews.label} title={reviews.title} />
        <div className="grid gap-5 md:grid-cols-2" data-stagger>
          {reviews.items.map((r) => (
            <figure key={r.author} className="card p-6">
              <p className="text-brand" aria-label={`${r.stars.replace(/[^★]/g, "").length} out of 5 stars`}>
                {r.stars}
              </p>
              <blockquote className="mt-3 text-text/90">{r.text}</blockquote>
              <figcaption className="mt-4">
                <span className="block font-semibold">{r.author}</span>
                <span className="text-sm text-muted">{r.tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <div className="relative overflow-hidden rounded-3xl border border-line-strong px-6 py-16 text-center sm:px-12" data-reveal>
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div className="absolute left-1/2 top-0 size-96 -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-sm text-brand">{cta.label}</p>
            <Rich as="h2" html={cta.title} className="mt-4 font-display text-5xl font-bold leading-[0.95] sm:text-7xl" />
            <p className="mx-auto mt-6 max-w-2xl text-muted">{cta.text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href={SITE.phoneHref}>{cta.buttons[0]?.label.replace(/^\S+\s/, "") ?? `Call ${SITE.phone}`}</Button>
              <Button href="/#courses" variant="ghost">
                {cta.buttons[1]?.label ?? "Explore Courses"}
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap justify-center gap-2">
              {cta.info.map((i) => (
                <li key={i}>
                  <Chip>{i}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Tagline text="⚡ Rank Up Digitaly — Elevate Your Digital Presence ⚡" />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
