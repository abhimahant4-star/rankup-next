import Link from "@/components/ui/SmartLink";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, PhoneCall, Rocket, ShieldCheck } from "lucide-react";
import { readJson } from "@/lib/content";
import { BRANCHES, COURSES, LANGUAGES, SITE } from "@/lib/site";
import { faqLd, pageMetadata, websiteLd } from "@/lib/seo";
import type { Benefits, CoursePage, FaqMaster, Meta } from "@/lib/types";
import { Badge, Button, Container, IconBox, Rich, Section, SectionHeader } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { BrandLogos, BrandTiles } from "@/components/ui/BrandLogos";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { pickPhotos, type PhotoId } from "@/lib/photos";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/JsonLd";
import { BenefitsSection, FaqInfo, GroupSection } from "@/components/sections/CourseSections";
import { Gallery, OurWork, Testimonials } from "@/components/sections/Shared";
import { LaunchContact } from "@/components/sections/LaunchContact";

type CardGroup = {
  title: string;
  text: string;
  cards: { icon?: string; title: string; subtitle?: string; text?: string; items: string[]; link?: string }[];
};
type Home = {
  meta: Meta;
  hero: { badge: string; title: string; text: string; features: string[] };
  whatWeDo: CardGroup;
  skills: CardGroup;
  technologies: CardGroup & { footer: string };
  banner: { title: string; text: string; cta: string; icons: string[] };
  whyLearn: {
    title: string;
    subtitle: string;
    text: string;
    cards: { icon?: string; title: string; text: string; tag: string }[];
    cta: { title: string; text: string; button: string; note: string };
    footer: string;
  };
  benefits: Benefits;
  group: NonNullable<CoursePage["group"]>;
  galleryTitle: { badge: string; title: string; button: string };
  faq: FaqMaster;
};

const home = readJson<Home>("home.json");
const WHAT_WE_DO_PHOTOS: PhotoId[] = ["art-marketing", "art-training", "art-webdev"];
const SKILL_PHOTOS: PhotoId[] = ["web-design", "full-stack", "google-ads"];
const WHY_PHOTOS = pickPhotos(home.whyLearn.cards.map((c) => c.title.replace(/<[^>]+>/g, "")), "Digital skills", [
  ...SKILL_PHOTOS,
  "digital-marketing",
  "branch-patiala",
  "branch-kharar",
]);

export const metadata: Metadata = pageMetadata(home.meta, "/");

const TECH: Record<string, string> = {
  html5: "HTML5", "css3-alt": "CSS3", js: "JavaScript", react: "React", node: "Node.js", python: "Python", php: "PHP",
  laravel: "Laravel", "git-alt": "Git", github: "GitHub", docker: "Docker", aws: "AWS", nextjs: "Next.js",
  figma: "Figma", bootstrap: "Bootstrap", angular: "Angular",
};
// Floating labels around the hero: [name, left %, top %]. Kept below the menu and clear of the headline.
const HERO_LABELS: [string, number, number][] = [
  ["Google Ads", 6, 24], ["Meta Ads", 82, 20], ["React", 3, 45], ["Google Analytics", 85, 40], ["Canva", 10, 66],
  ["Figma", 87, 62], ["Instagram", 5, 84], ["Python", 78, 80], ["Node.js", 22, 92], ["ChatGPT", 68, 93],
];
// "View Curriculum" links on the skill cards, pointed at the matching course pages.
const SKILL_LINKS = [
  "/courses/web-designing-course-in-chandigarh",
  "/courses/best-mern-stack-course-in-chandigarh",
  "/courses/best-digital-marketing-course-in-chandigarh",
];

function CardGrid({ group, cols = 3, links, photos }: { group: CardGroup; cols?: 3 | 4; links?: string[]; photos?: PhotoId[] }) {
  return (
    <div className={`swipe grid gap-5 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} data-stagger>
      {group.cards.map((c, i) => (
        <article key={c.title} className="card card-hover group flex flex-col overflow-hidden">
          <CardPhoto id={photos?.[i]} />
          <div className="flex flex-1 flex-col p-6">
          <BrandTiles title={c.title}>
            <IconBox>
              <Icon name={c.icon} className="size-6" />
            </IconBox>
          </BrandTiles>
          <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
          {c.subtitle ? <p className="mt-1 text-sm font-medium text-accent">{c.subtitle}</p> : null}
          {c.text ? <p className="mt-3 text-sm text-muted">{c.text}</p> : null}
          <ul className="mt-4 grid flex-1 content-start gap-2">
            {c.items.map((it) => (
              <li key={it} className="flex gap-2 text-sm text-text/85">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="flex-1">{it}</span>
                <BrandLogos text={it} />
              </li>
            ))}
          </ul>
          {c.link && links?.[i] ? (
            <Link href={links[i]} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand">
              {c.link}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { hero, whatWeDo, skills, technologies, banner, whyLearn, benefits, group, faq } = home;
  return (
    <>
      {/* HERO */}
      <section className="relative flex items-center overflow-hidden pb-10 pt-28 sm:min-h-[92svh] sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute left-1/2 top-1/3 size-[640px] -translate-x-1/2 -translate-y-1/2 glow text-brand/20" />
          {HERO_LABELS.map(([t, left, top], i) => (
              <span
                key={t}
                className="absolute hidden items-center gap-2 whitespace-nowrap rounded-full border border-line bg-[#070b07]/85 px-3 py-1.5 font-display text-xs text-text/80 xl:flex [@media(max-height:640px)]:!hidden"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animation: `float ${6 + (i % 4)}s ease-in-out ${i * 0.4}s infinite`,
                }}
              >
                <BrandLogos text={t} size="size-5" />
                {t}
              </span>
            ))}
        </div>
        <Container className="text-center">
          <Badge>{hero.badge}</Badge>
          <Rich
            as="h1"
            html={hero.title}
            className="mx-auto mt-6 max-w-5xl font-display text-[9.8vw] font-bold leading-[1.08] sm:leading-[1.02] sm:text-6xl lg:text-[5.5rem] [&_span]:whitespace-nowrap [&_span]:bg-gradient-to-r [&_span]:from-brand [&_span]:to-accent [&_span]:bg-clip-text [&_span]:text-transparent"
          />
          <p className="mx-auto mt-7 max-w-2xl text-lg text-muted sm:text-xl">{hero.text}</p>
          <div className="btn-row mt-10 flex flex-wrap justify-center gap-3">
            <Button href="#courses">Explore Courses</Button>
            <Button href="/contact-us" variant="ghost">
              Book a Free Demo
            </Button>
          </div>
          <ul className="mx-auto mt-7 flex max-w-3xl flex-wrap justify-center gap-2 sm:mt-12 sm:gap-3" data-stagger>
            {hero.features.map((f) => (
              <li key={f} className="card flex items-center gap-2 px-3 py-2 text-[13px] font-medium sm:px-4 sm:py-2.5 sm:text-sm">
                <ShieldCheck className="size-4 shrink-0 text-brand" aria-hidden="true" />
                {f.replace(/^✔\s*/, "")}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* WHAT WE DO */}
      <Section>
        <SectionHeader title={whatWeDo.title} subtitle={whatWeDo.text} />
        <CardGrid group={whatWeDo} photos={WHAT_WE_DO_PHOTOS} />
      </Section>

      {/* COURSE DIRECTORY (internal links to every course page) */}
      <Section id="courses">
        <SectionHeader badge="Courses" title={skills.title} subtitle={skills.text} />
        <CardGrid group={skills} links={SKILL_LINKS} photos={SKILL_PHOTOS} />
        <div className="mt-6 grid gap-5 sm:mt-12 lg:grid-cols-[2fr_1fr]">
          <div className="card p-4 sm:p-6" data-reveal>
            <h3 className="text-lg font-bold">Courses in Mohali &amp; Chandigarh</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {COURSES.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="flex min-h-11 items-center justify-between rounded-xl border border-line px-4 text-sm transition-colors hover:border-brand hover:text-brand">
                    <span className="flex items-center gap-2.5">
                      {c.label}
                      <BrandLogos text={c.label} size="size-[18px]" />
                    </span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-4 sm:p-6" data-reveal>
            <h3 className="text-lg font-bold">Programming Languages</h3>
            <ul className="mt-4 grid gap-2">
              {LANGUAGES.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="flex min-h-11 items-center justify-between rounded-xl border border-line px-4 text-sm transition-colors hover:border-brand hover:text-brand">
                    <span className="flex items-center gap-2.5">
                      {c.label}
                      <BrandLogos text={c.label} size="size-[18px]" />
                    </span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* TECHNOLOGIES */}
      <Section>
        <SectionHeader title={technologies.title} subtitle={technologies.text} />
        <CardGrid group={technologies} cols={4} />
        <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-muted" data-reveal>
          <Rocket className="size-4 shrink-0 text-brand" aria-hidden="true" />
          {technologies.footer}
        </p>
      </Section>

      {/* BANNER */}
      <Section>
        <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl border border-line-strong bg-gradient-to-br from-brand/10 via-black/50 to-transparent p-5 sm:p-12 lg:grid-cols-2" data-reveal>
          <div>
            <Rich as="h2" html={banner.title} className="text-3xl font-bold sm:text-5xl" />
            <p className="mt-5 text-lg text-muted">{banner.text}</p>
            <div className="mt-8">
              <Button href="/contact-us">{banner.cta.replace(/\s*→$/, "")}</Button>
            </div>
          </div>
          <ul className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Technologies we use">
            {banner.icons.map((i) => (
              <li key={i} className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-black/40 p-1 text-center font-display text-xs font-semibold sm:p-2 text-text/80 transition-colors hover:border-brand hover:text-brand sm:text-xs">
                <BrandLogos text={TECH[i] ?? i} size="size-7 sm:size-9" />
                {TECH[i] ?? i}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* WHY LEARN DIGITAL SKILLS */}
      <Section>
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-12" data-reveal>
          <Rich as="h2" html={whyLearn.title} className="text-3xl font-bold sm:text-5xl" />
          <h3 className="mt-4 text-lg font-semibold text-accent sm:text-xl">{whyLearn.subtitle}</h3>
          <p className="mt-3 text-muted">{whyLearn.text}</p>
        </div>
        <div className="swipe grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {whyLearn.cards.map((c, i) => (
            <article key={c.title} className="card card-hover group flex flex-col overflow-hidden">
              <CardPhoto id={WHY_PHOTOS[i]} />
              <div className="flex flex-1 flex-col p-5">
              <IconBox>
                <Icon name={c.icon} />
              </IconBox>
              <Rich as="h3" html={c.title} className="mt-4 text-lg font-bold" />
              <p className="mt-2 flex-1 text-sm text-muted">{c.text}</p>
              <span className="mt-4 w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">{c.tag}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-3xl border border-line-strong bg-[radial-gradient(circle_at_50%_0%,rgba(57,255,20,0.2),transparent_65%)] px-5 py-9 sm:mt-14 sm:px-6 sm:py-12 text-center" data-reveal>
          <h3 className="text-2xl font-bold sm:text-3xl">{whyLearn.cta.title}</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted">{whyLearn.cta.text}</p>
          <div className="mt-7 flex justify-center">
            <Button href={SITE.phoneHref}>
              <PhoneCall className="size-4" aria-hidden="true" />
              {whyLearn.cta.button}
            </Button>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted">
            <Clock className="size-3.5 shrink-0" aria-hidden="true" />
            {whyLearn.cta.note}
          </p>
        </div>
        <p className="mt-8 text-center text-sm text-muted">{whyLearn.footer}</p>
      </Section>

      <BenefitsSection b={benefits} />

      {/* BRANCHES */}
      <Section id="branches">
        <SectionHeader
          badge="Our Branches"
          title="Admissions Open at Our New <span>Patiala &amp; Kharar Branches</span>"
          subtitle="The same practical, project-based training from Rank Up Digitaly, beyond Mohali and Chandigarh. LED smart classrooms, 2 days free demo classes, live projects and 100% placement assistance."
        />
        <div className="swipe grid gap-6 lg:grid-cols-2">
          {BRANCHES.map((b) => (
            <div key={b.key} className="group relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-black/60 to-brand/10" data-reveal>
              <CardPhoto id={`branch-${b.key}`} className="aspect-[21/9]" />
              <div className="absolute -right-24 -top-24 size-64 glow text-accent/15" aria-hidden="true" />
              <div className="relative p-4 sm:p-8">
                <h3 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
                  <MapPin className="size-7 text-accent" aria-hidden="true" />
                  {b.city} Branch
                </h3>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {b.courses.map((c) => (
                    <li key={c.href}>
                      <Link href={c.href} className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-line bg-black/40 px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          {c.label} in {b.city}
                          <BrandLogos text={c.label} size="size-[18px]" />
                        </span>
                        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="btn-row mt-5 flex sm:mt-6">
                  <Button href={b.hub}>{`Explore ${b.city} Branch`}</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <GroupSection g={group} courseName="training" />
      <Gallery badge={home.galleryTitle.badge} title={home.galleryTitle.title} />
      <Testimonials />
      <OurWork />

      <Section id="faq">
        <SectionHeader badge={faq.badge} title={faq.title} />
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Faq items={faq.items} />
          <FaqInfo info={faq.info} help={faq.help} courseName="training" />
        </div>
      </Section>

      <LaunchContact context="Home page — business enquiry" />
      <JsonLd data={faqLd(faq.items)} />
      <JsonLd data={websiteLd()} />
    </>
  );
}
