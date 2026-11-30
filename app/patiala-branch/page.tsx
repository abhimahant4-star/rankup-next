import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, CircleCheck, GraduationCap, MapPin, MonitorSmartphone, Phone, Sparkles, Users } from "lucide-react";
import { getPatialaPages } from "@/lib/content";
import { PATIALA, PATIALA_HUB, SITE, waLink } from "@/lib/site";
import { abs, breadcrumbLd, faqLd, orgId, pageMetadata } from "@/lib/seo";
import { Badge, Button, Chip, Container, IconBox, Section, SectionHeader } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata(
  {
    title: "Patiala Branch | Digital Marketing, AI, Web & Computer Courses in Patiala - Rank Up Digitaly",
    description:
      "Rank Up Digitaly is now in Patiala. Join practical Digital Marketing, SEO, AI, React, MEAN Stack, Web Designing, UI/UX, Graphic Designing and Computer courses with 2 days free demo classes and placement assistance.",
    keywords:
      "courses in Patiala, computer institute in Patiala, digital marketing course in Patiala, IT training institute Patiala, web designing course Patiala, AI course Patiala, Rank Up Digitaly Patiala",
  },
  PATIALA_HUB,
  { other: { "geo.region": "IN-PB", "geo.placename": "Patiala" } },
);

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

// Hub-level FAQ assembled from answers that are identical across the Patiala course pages.
const HUB_FAQ = [
  { q: "Can I attend a free demo class?", a: "Yes. You can attend two days of free demo classes at our Patiala branch before you enrol." },
  {
    q: "Will I get a job after completing the course?",
    a: "You get 100% placement assistance, including resume and LinkedIn building, mock interviews and 5 interview drives with our hiring partners.",
  },
  {
    q: "Are online batches available?",
    a: "Yes. Along with classroom batches at the Patiala branch we run live online and hybrid batches, plus morning, afternoon, evening and weekend timings.",
  },
  {
    q: "Is there a group discount?",
    a: "Yes. Join with three or more friends and save more with our group discount. Easy fee instalments are also available.",
  },
];

const PERKS = [
  { icon: CalendarCheck, title: "2 Days Free Demo", text: "Meet the trainers and attend two free classes before you decide." },
  { icon: MonitorSmartphone, title: "LED Smart Classrooms", text: "High-tech classrooms at the Patiala branch with a developer-ready setup." },
  { icon: GraduationCap, title: "Certification", text: "Rank Up Digitaly certificate plus guided preparation for industry certifications." },
  { icon: Users, title: "Placement Assistance", text: "Resume, LinkedIn, mock interviews and 5 interview drives with hiring partners." },
];

export default function PatialaHub() {
  const pages = getPatialaPages();
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const branch = pages[0]?.blocks.find((b) => b.type === "branch");
  const areas = pages[0]?.blocks.filter((b) => b.type === "chips").at(-1);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Patiala Branch", path: PATIALA_HUB },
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
                <MapPin className="size-3.5" aria-hidden="true" /> Admissions Open at Our New Patiala Branch
              </Badge>
              <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
                Rank Up Digitaly <span className="block bg-gradient-to-r from-accent to-brand bg-clip-text text-transparent">Patiala Branch</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
                Practical, job-ready training in Digital Marketing, SEO, AI, Web Development, Design and Computers — taught by working professionals, now in Patiala. Classroom, live online and hybrid batches.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={waLink("Hi Rank Up Digitaly, I want to book a free demo class at the Patiala branch.")}>Book Free Demo Class</Button>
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
        <SectionHeader badge="Courses in Patiala" title="Choose Your <span>Career Course</span>" subtitle="Every program is 100% practical, with live projects, certification and placement support." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {PATIALA.map((link) => {
            const p = bySlug.get(link.href.slice(1));
            const hero = p?.blocks.find((b) => b.type === "hero");
            const hl = p?.blocks.find((b) => b.type === "highlights");
            return (
              <Link key={link.href} href={link.href} className="card card-hover group flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-bold">{hero?.type === "hero" ? hero.title : `${link.label} in Patiala`}</h2>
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
              </Link>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Why Students in Patiala <span>Choose Us</span>" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {PERKS.map((p) => (
            <article key={p.title} className="card card-hover p-6">
              <IconBox>
                <p.icon className="size-5" aria-hidden="true" />
              </IconBox>
              <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.text}</p>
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
          <SectionHeader title={areas.title} subtitle="Students join our Patiala branch from every part of the city and nearby towns, and from across India through live online batches." />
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
                <iframe src={branch.map} title="Map — Rank Up Digitaly Patiala branch" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-[340px] border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180" />
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      <Section id="faq">
        <SectionHeader title="Patiala Branch <span>FAQs</span>" />
        <div className="mx-auto max-w-3xl">
          <Faq items={HUB_FAQ} />
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "@id": `${abs(PATIALA_HUB)}#org`,
          name: "Rank Up Digitaly - Patiala",
          url: abs(PATIALA_HUB),
          telephone: "+91-6284686544",
          email: SITE.email,
          address: { "@type": "PostalAddress", addressLocality: "Patiala", addressRegion: "Punjab", postalCode: "147001", addressCountry: "IN" },
          parentOrganization: { "@id": orgId },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Courses in Patiala",
            itemListElement: PATIALA.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Course", name: `${l.label} in Patiala`, url: abs(l.href) } })),
          },
        }}
      />
      <JsonLd data={faqLd(HUB_FAQ)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
