import Link from "next/link";
import { ArrowUpRight, CalendarCheck, CircleCheck, GraduationCap, MapPin, MonitorSmartphone, Phone, Sparkles, Users } from "lucide-react";
import { getBranchPages } from "@/lib/content";
import { getBranch, SITE, waLink, type BranchKey } from "@/lib/site";
import { abs, breadcrumbLd, faqLd, orgId } from "@/lib/seo";
import { Badge, Button, Chip, Container, IconBox, Section, SectionHeader } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { photoFor, type PhotoId } from "@/lib/photos";
import { ComingSoonNotice } from "@/components/sections/ComingSoon";
import { notifyLink } from "@/lib/comingSoon";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/JsonLd";

const PERK_PHOTOS: PhotoId[] = ["own-mentor", "training", "own-certificate", "own-counselling"];

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

/** The parts of a hub page that are written separately for each city. */
export type HubCopy = {
  intro: string;
  areasText: string;
  faq: { q: string; a: string }[];
};

const perks = (city: string) => [
  { icon: CalendarCheck, title: "2 Days Free Demo", text: "Meet the trainers and attend two free classes before you decide." },
  { icon: MonitorSmartphone, title: "LED Smart Classrooms", text: `High-tech classrooms at the ${city} branch with a developer-ready setup.` },
  { icon: GraduationCap, title: "Certification", text: "Rank Up Digitaly certificate plus guided preparation for industry certifications." },
  { icon: Users, title: "Placement Assistance", text: "Resume, LinkedIn, mock interviews and 5 interview drives with hiring partners." },
];

/** Landing page for a city branch: /patiala-branch, /kharar-branch. */
export function BranchHub({ branchKey, copy }: { branchKey: BranchKey; copy: HubCopy }) {
  const { city, hub, courses, postalCode, comingSoon } = getBranch(branchKey);
  const pages = getBranchPages(branchKey);
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const branch = pages[0]?.blocks.find((b) => b.type === "branch");
  const areas = pages[0]?.blocks.filter((b) => b.type === "chips").at(-1);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: `${city} Branch`, path: hub },
  ];

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <div className="pointer-events-none absolute right-0 top-20 -z-10 size-[520px] rounded-full bg-accent/15 blur-[140px]" aria-hidden="true" />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <Badge className="border-accent/50 bg-accent/10 text-accent">
                <MapPin className="size-3.5" aria-hidden="true" /> {comingSoon ? `Opening Soon in ${city}` : `Admissions Open at Our New ${city} Branch`}
              </Badge>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
                Rank Up Digitaly <span className="block bg-gradient-to-r from-accent to-brand bg-clip-text text-transparent">{city} Branch</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
                {copy.intro}
              </p>
              {comingSoon ? <ComingSoonNotice city={city} /> : null}
              <div className="mt-9 flex flex-wrap gap-3">
                {comingSoon ? (
                  <Button href={notifyLink(city)}>Notify Me When It Opens</Button>
                ) : (
                  <Button href={waLink(`Hi Rank Up Digitaly, I want to book a free demo class at the ${city} branch.`)}>Book Free Demo Class</Button>
                )}
                <Button href={SITE.phoneHref} variant="ghost">
                  <Phone className="size-4" aria-hidden="true" /> Call {SITE.phone}
                </Button>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3" data-stagger>
              {[
                ["10", "Career Courses"],
                ["4500+", "Students Trained"],
                ["150+", "Hiring Partners"],
                ["2 Days", "Free Demo"],
              ].map(([v, l]) => (
                <li key={l} className="card p-5 text-center">
                  <span className="block font-display text-3xl font-bold text-accent">{v}</span>
                  <span className="text-xs text-muted">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Section id="courses">
        <SectionHeader badge={`Courses in ${city}`} title="Choose Your <span>Career Course</span>" subtitle="Every program is 100% practical, with live projects, certification and placement support." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {courses.map((link) => {
            const p = bySlug.get(link.href.slice(1));
            const hero = p?.blocks.find((b) => b.type === "hero");
            const hl = p?.blocks.find((b) => b.type === "highlights");
            return (
              <Link key={link.href} href={link.href} className="card card-hover group flex flex-col overflow-hidden">
                <CardPhoto id={photoFor(link.label)} />
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-bold">{hero?.type === "hero" ? hero.title : `${link.label} in ${city}`}</h2>
                  <ArrowUpRight className="size-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                {hero?.type === "hero" ? <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted">{strip(hero.lead)}</p> : null}
                {hl?.type === "highlights" ? (
                  <ul className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
                    {hl.items.slice(0, 3).map((s) => (
                      <li key={s.label} className="text-center">
                        <span className="block font-display font-bold text-brand">{s.value}</span>
                        <span className="text-[11px] leading-tight text-muted">{s.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeader title={`Why Students in ${city} <span>Choose Us</span>`} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {perks(city).map((p, i) => (
            <article key={p.title} className="card card-hover group overflow-hidden">
              <CardPhoto id={PERK_PHOTOS[i]} />
              <div className="p-6">
              <IconBox>
                <p.icon className="size-5" aria-hidden="true" />
              </IconBox>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2" data-reveal>
          {["Free 2-day demo classes", "Group discount for 3+ students", "Free career counselling", "Free spoken English & PD sessions", "Easy fee instalments"].map((c) => (
            <Chip key={c}>
              <Sparkles className="mr-1.5 size-3.5 text-accent" aria-hidden="true" />
              {c}
            </Chip>
          ))}
        </div>
      </Section>

      {areas?.type === "chips" ? (
        <Section>
          <SectionHeader title={areas.title} subtitle={copy.areasText} />
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5" data-stagger>
            {areas.chips.map((c) => (
              <li key={c}>
                <Chip>{c}</Chip>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {branch?.type === "branch" ? (
        <Section id="visit">
          <SectionHeader title={branch.title} />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card grid content-start gap-5 p-6 sm:p-8" data-reveal>
              {branch.rows.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <IconBox>
                    <CircleCheck className="size-5" aria-hidden="true" />
                  </IconBox>
                  <div>
                    <h3 className="font-semibold">{r.title}</h3>
                    <p className="rt text-sm text-muted" dangerouslySetInnerHTML={{ __html: r.text }} />
                  </div>
                </div>
              ))}
              <div className="mt-2 flex flex-wrap gap-3">
                {branch.ctas.map((c, i) => (
                  <Button key={c.label} href={c.href} variant={i === 0 ? "primary" : "ghost"}>
                    {c.label}
                  </Button>
                ))}
              </div>
            </div>
            {branch.map ? (
              <div className="card min-h-[340px] overflow-hidden p-0" data-reveal>
                <iframe src={branch.map} title={`Map — Rank Up Digitaly ${city} branch`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-[340px] border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180" />
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      <Section id="faq">
        <SectionHeader title={`${city} Branch <span>FAQs</span>`} />
        <div className="mx-auto max-w-3xl">
          <Faq items={copy.faq} />
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "@id": `${abs(hub)}#org`,
          name: `Rank Up Digitaly - ${city}`,
          url: abs(hub),
          telephone: "+91-6284686544",
          email: SITE.email,
          address: { "@type": "PostalAddress", addressLocality: city, addressRegion: "Punjab", postalCode, addressCountry: "IN" },
          parentOrganization: { "@id": orgId },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `Courses in ${city}`,
            itemListElement: courses.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Course", name: `${l.label} in ${city}`, url: abs(l.href) } })),
          },
        }}
      />
      <JsonLd data={faqLd(copy.faq)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
