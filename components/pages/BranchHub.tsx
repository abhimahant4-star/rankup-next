import Link from "@/components/ui/SmartLink";
import { ArrowUpRight, CalendarCheck, CircleCheck, GraduationCap, MapPin, MonitorSmartphone, Phone, Sparkles, Users } from "lucide-react";
import { getBranchPages } from "@/lib/content";
import { SITE, waLink, type Branch, type NavLink } from "@/lib/site";
import { abs, breadcrumbLd, faqLd, HOURS, ogImage, orgId } from "@/lib/seo";
import { Badge, Button, Chip, Container, IconBox, Section, SectionHeader } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { photoFor, type PhotoId } from "@/lib/photos";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/JsonLd";

const PERK_PHOTOS: PhotoId[] = ["own-mentor", "training", "own-certificate", "own-counselling"];

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

/** The parts of a hub page that are written separately for each city. */
export type HubCopy = {
  intro: string;
  areasText?: string;
  faq: { q: string; a: string }[];
};

type Visit = { title: string; rows: { title: string; text: string }[]; ctas: { label: string; href: string }[]; map?: string };
type Card = { title: string; text?: string; highlights?: { value: string; label: string }[] };
/** Everything about one branch that the page shows. City branches get this from their course files (cityBranch). */
export type HubBranch = Pick<Branch, "city" | "hub" | "courses" | "postalCode"> & {
  badge: string;
  stats: [string, string][];
  card: (link: NavLink) => Card;
  offers: string[];
  coursesTitle?: string;
  areas?: { title: string; chips: string[] };
  visit?: Visit;
  /** A separate branch for Google. The main institute is already described on every page (organizationLd). */
  ownLd?: boolean;
};

/** A branch with its own course pages in content/<key>/: Patiala, Kharar. */
export function cityBranch(branch: Branch): HubBranch {
  const pages = getBranchPages(branch.key);
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const visit = pages[0]?.blocks.find((b) => b.type === "branch");
  const areas = pages[0]?.blocks.filter((b) => b.type === "chips").at(-1);
  return {
    ...branch,
    badge: `Admissions Open at Our New ${branch.city} Branch`,
    stats: [
      [String(branch.courses.length), "Career Courses"],
      ["4500+", "Students Trained"],
      ["150+", "Hiring Partners"],
      ["2 Days", "Free Demo"],
    ],
    card: (link) => {
      const blocks = bySlug.get(link.href.slice(1))?.blocks;
      const hero = blocks?.find((b) => b.type === "hero");
      const hl = blocks?.find((b) => b.type === "highlights");
      return {
        title: hero?.type === "hero" ? hero.title : `${link.label} in ${branch.city}`,
        text: hero?.type === "hero" ? strip(hero.lead) : undefined,
        highlights: hl?.type === "highlights" ? hl.items.slice(0, 3) : undefined,
      };
    },
    offers: ["Free 2-day demo classes", "Group discount for 3+ students", "Free career counselling", "Free spoken English & PD sessions", "Easy fee instalments"],
    areas: areas?.type === "chips" ? areas : undefined,
    visit: visit?.type === "branch" ? visit : undefined,
    ownLd: true,
  };
}

const perks = (city: string) => [
  { icon: CalendarCheck, title: "2 Days Free Demo", text: "Meet the trainers and attend two free classes before you decide." },
  { icon: MonitorSmartphone, title: "LED Smart Classrooms", text: `High-tech classrooms at the ${city} branch with a developer-ready setup.` },
  { icon: GraduationCap, title: "Certification", text: "Rank Up Digitaly certificate plus guided preparation for industry certifications." },
  { icon: Users, title: "Placement Assistance", text: "Resume, LinkedIn, mock interviews and 5 interview drives with hiring partners." },
];

/** Landing page for a branch, with all its courses: /mohali-branch, /patiala-branch, /kharar-branch. */
export function BranchHub({ branch, copy }: { branch: HubBranch; copy: HubCopy }) {
  const { city, hub, courses, postalCode, areas, visit } = branch;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: `${city} Branch`, path: hub },
  ];

  return (
    <>
      <section className="relative overflow-hidden pb-8 sm:pb-16 pt-28 sm:pt-44">
        <div className="pointer-events-none absolute right-0 top-20 -z-10 size-[520px] glow text-accent/15" aria-hidden="true" />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <Badge className="border-accent/50 bg-accent/10 text-accent">
                <MapPin className="size-3.5" aria-hidden="true" /> {branch.badge}
              </Badge>
              <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
                Rank Up Digitaly <span className="block bg-gradient-to-r from-accent to-brand bg-clip-text text-transparent">{city} Branch</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
                {copy.intro}
              </p>
              <div className="btn-row mt-9 flex flex-wrap gap-3">
                <Button href={waLink(`Hi Rank Up Digitaly, I want to book a free demo class at the ${city} branch.`)}>Book Free Demo Class</Button>
                <Button href={SITE.phoneHref} variant="ghost">
                  <Phone className="size-4" aria-hidden="true" /> Call {SITE.phone}
                </Button>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3" data-stagger>
              {branch.stats.map(([v, l]) => (
                <li key={l} className="card p-4 text-center sm:p-5">
                  <span className="block font-display text-2xl sm:text-3xl font-bold text-accent">{v}</span>
                  <span className="text-xs text-muted">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Section id="courses">
        <SectionHeader badge={`Courses in ${city}`} title={branch.coursesTitle ?? "Choose Your <span>Career Course</span>"} subtitle="Every program is 100% practical, with live projects, certification and placement support." />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" data-stagger>
          {courses.map((link) => {
            const c = branch.card(link);
            return (
              <Link key={link.href} href={link.href} className="card card-hover group flex overflow-hidden sm:flex-col">
                <CardPhoto id={photoFor(link.label)} className="max-sm:aspect-auto max-sm:min-h-24 max-sm:w-28 max-sm:shrink-0 max-sm:border-0" />
                <div className="flex min-w-0 flex-1 flex-col p-4 max-sm:justify-center sm:p-6">
                <div className="flex items-center justify-between gap-3 sm:items-start">
                  <h2 className="text-base font-bold sm:text-xl">{c.title}</h2>
                  <ArrowUpRight className="size-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                {c.text ? <p className="mt-3 mb-auto line-clamp-3 text-sm text-muted max-sm:hidden">{c.text}</p> : null}
                {c.highlights ? (
                  <ul className="mt-1.5 flex flex-wrap gap-x-3 text-xs sm:mt-5 sm:grid sm:grid-cols-3 sm:gap-2 sm:border-t sm:border-line sm:pt-4 sm:text-base">
                    {c.highlights.map((s) => (
                      <li key={s.label} className="max-sm:nth-3:hidden sm:text-center">
                        <span className="font-display sm:block font-bold text-brand">{s.value}</span>{" "}
                        <span className="text-xs leading-tight text-muted">{s.label}</span>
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
        <div className="swipe grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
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
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-10" data-reveal>
          {branch.offers.map((c) => (
            <Chip key={c}>
              <Sparkles className="mr-1.5 size-3.5 text-accent" aria-hidden="true" />
              {c}
            </Chip>
          ))}
        </div>
      </Section>

      {areas ? (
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

      {visit ? (
        <Section id="visit">
          <SectionHeader title={visit.title} />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card grid content-start gap-5 p-5 sm:p-8" data-reveal>
              {visit.rows.map((r) => (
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
              <div className="btn-row mt-2 flex flex-wrap gap-3">
                {visit.ctas.map((c, i) => (
                  <Button key={c.label} href={c.href} variant={i === 0 ? "primary" : "ghost"}>
                    {c.label}
                  </Button>
                ))}
              </div>
            </div>
            {visit.map ? (
              <div className="card min-h-[340px] overflow-hidden p-0" data-reveal>
                <iframe src={visit.map} title={`Map — Rank Up Digitaly ${city} branch`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full min-h-[340px] border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180" />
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

      {branch.ownLd ? (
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
            image: abs(ogImage(hub)),
            openingHoursSpecification: HOURS.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `Courses in ${city}`,
              itemListElement: courses.map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Course", name: `${l.label} in ${city}`, url: abs(l.href) } })),
            },
          }}
        />
      ) : null}
      <JsonLd data={faqLd(copy.faq)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
