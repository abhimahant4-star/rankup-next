import { Check, CircleCheck, CircleX, Gift, MapPin, Sparkles } from "lucide-react";
import type { BranchBlock, BranchPage } from "@/lib/types";
import { Badge, Button, Chip, Container, IconBox, Rich, Section, SectionHeader } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { BrandLogos, BrandTiles, TextLogos } from "@/components/ui/BrandLogos";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { pickPhotos, photoFor, type PhotoId } from "@/lib/photos";
import { Faq } from "@/components/ui/Faq";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/ui/EnquiryForm";

// Default hero code snippet from the original branch page script (used when a page sets none).
const DEFAULT_CODE = `<section class="hero">\n  <h1>Your Business</h1>\n  <p>Fast. Secure. SEO-ready.</p>\n  <a href="#contact">Start</a>\n</section>\n\n/* PageSpeed: 90+ */`;

// The branch pages use their own icon sprite names; map them to the shared icon set.
const ICON_NAMES: Record<string, string> = {
  search: "search", tool: "tools", zap: "zap", pin: "pin", server: "server", code: "code", layout: "layout",
  phone: "phone", mail: "mail", chart: "chart-line", users: "users", award: "certificate", briefcase: "briefcase",
};

function Ctas({ ctas, center }: { ctas: { label: string; href: string }[]; center?: boolean }) {
  if (!ctas.length) return null;
  return (
    <div className={`btn-row mt-7 flex flex-wrap gap-3 sm:mt-8 ${center ? "justify-center" : ""}`}>
      {ctas.map((c, i) => (
        <Button key={c.label} href={c.href} variant={i === 0 ? "primary" : "ghost"}>
          {c.label}
        </Button>
      ))}
    </div>
  );
}

function Block({ b, courseName, city, photos }: { b: BranchBlock; courseName: string; city: string; photos: (PhotoId | undefined)[] }) {
  switch (b.type) {
    case "highlights":
      return (
        <Container className="-mt-4 pb-8">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6" data-reveal>
            {b.items.map((s) => (
              <div key={s.label} className="bg-surface px-4 py-5 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-bold text-brand">{s.value}</span>
                  <span className="text-xs text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      );
    case "about":
      return (
        <Section>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div data-reveal>
              <h2 className="text-3xl font-bold sm:text-4xl">{b.title}</h2>
              <div className="mt-5 grid gap-4 text-muted">
                {b.paragraphs.map((p) => (
                  <Rich key={p} as="p" html={p} />
                ))}
              </div>
              {b.cta ? <Ctas ctas={[b.cta]} /> : null}
            </div>
            <div className="grid gap-3">
              <div className="card group overflow-hidden" data-reveal>
                <CardPhoto id={photos[0]} className="border-0" />
              </div>
            <ul className="grid gap-3 sm:grid-cols-2" data-stagger>
              {b.checks.map((c) => (
                <li key={c} className="card flex items-center gap-4 p-3.5 sm:p-5">
                  <IconBox>
                    <CircleCheck className="size-5" aria-hidden="true" />
                  </IconBox>
                  <span className="text-sm font-semibold">{c}</span>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </Section>
      );
    case "cards": {
      const cols = b.cols === 2 ? "md:grid-cols-2" : b.cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
      return (
        <Section>
          <SectionHeader title={b.title} subtitle={b.sub} />
          <div className={`swipe grid gap-5 ${cols}`} data-stagger>
            {b.cards.map((c, i) => (
              <article key={c.title} className="card card-hover group flex flex-col overflow-hidden">
                <CardPhoto id={photos[i]} />
                <div className="flex flex-1 flex-col p-6">
                {c.label ? (
                  <span className="font-display text-5xl font-bold text-brand/80">{c.label}</span>
                ) : (
                  <BrandTiles title={c.title}>
                    <IconBox>
                      <Icon name={c.icon ? ICON_NAMES[c.icon] ?? c.icon : "sparkles"} />
                    </IconBox>
                  </BrandTiles>
                )}
                <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{c.text}</p>
                <TextLogos title={c.label ? "" : c.title} text={c.label ? `${c.title}. ${c.text}` : c.text} className="mt-3" />
                {c.note ? <p className="mt-4 text-sm font-semibold text-accent">{c.note}</p> : null}
                {c.tag ? <span className="mt-4 w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{c.tag}</span> : null}
                </div>
              </article>
            ))}
          </div>
          {b.note ? <p className="mt-6 text-center text-xs text-muted">{b.note}</p> : null}
        </Section>
      );
    }
    case "modules":
      return (
        <Section id={b.id}>
          <SectionHeader title={b.title} subtitle={b.sub} />
          <ol className="swipe-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {b.modules.map((m) => (
              <li key={m.number} className="card card-hover p-5">
                <span className="font-display text-sm font-bold text-brand">{m.number}</span>
                <h3 className="mt-2 font-bold">{m.title}</h3>
                <p className="mt-1 text-sm text-muted">{m.text}</p>
                <TextLogos text={`${m.title}. ${m.text}`} className="mt-3" />
              </li>
            ))}
          </ol>
          <Ctas ctas={b.ctas} center />
        </Section>
      );
    case "chips":
      return (
        <Section>
          <SectionHeader title={b.title} subtitle={b.sub} />
          <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5" data-stagger>
            {b.chips.map((c) => (
              <li key={c}>
                <Chip>{c}</Chip>
              </li>
            ))}
          </ul>
        </Section>
      );
    case "checks":
      return (
        <Section>
          <SectionHeader title={b.title} subtitle={b.sub} />
          <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2" data-stagger>
            {b.items.map((c) => (
              <li key={c} className="card flex items-center gap-3 p-4">
                <Check className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </Section>
      );
    case "offer":
      return (
        <Section>
          <div className="relative overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-br from-brand/15 via-black/50 to-accent/10 p-8 sm:p-12" data-reveal>
            <div className="absolute -right-20 -top-20 size-64 glow text-brand/20" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <Badge>
                  <Gift className="size-3.5" aria-hidden="true" /> Opening offer
                </Badge>
                <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{b.title}</h2>
                <p className="mt-4 text-muted">{b.text}</p>
                <Ctas ctas={b.ctas} />
              </div>
              <ul className="grid gap-2.5">
                {b.chips.map((c) => (
                  <li key={c} className="flex items-center gap-3 rounded-xl border border-line bg-black/40 px-4 py-3 text-sm">
                    <Sparkles className="size-4 shrink-0 text-brand" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      );
    case "timeline":
      return (
        <Section>
          <SectionHeader title={b.title} />
          <ol className="relative mx-auto grid max-w-3xl gap-4 border-l border-line-strong pl-8 max-sm:ml-5 sm:gap-6" data-stagger>
            {b.items.map((it) => (
              <li key={it.number} className="relative">
                <span className="absolute -left-[3.05rem] top-0 grid size-10 place-items-center rounded-full border border-brand bg-black font-display text-sm font-bold text-brand shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                  {it.number}
                </span>
                <div className="card p-5">
                  <h3 className="font-bold">{it.title}</h3>
                  <p className="mt-1 text-sm text-muted">{it.text}</p>
                  <TextLogos text={`${it.title}. ${it.text}`} className="mt-3" />
                </div>
              </li>
            ))}
          </ol>
        </Section>
      );
    case "compare":
      return (
        <Section>
          <SectionHeader title={b.title} />
          <div className="card mx-auto max-w-4xl overflow-x-auto p-0" data-reveal>
            <table className="w-full text-left text-[13px] sm:min-w-[560px] sm:text-sm">
              <thead>
                <tr className="border-b border-line">
                  {b.head.map((h, i) => (
                    <th key={h} scope="col" className={`px-3 py-3.5 font-display sm:px-5 sm:py-4 font-semibold ${i === 1 ? "bg-brand/10 text-brand" : "text-text"}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-3 py-3 font-medium sm:px-5 sm:py-3.5 text-text/90">
                      {r[0]}
                    </th>
                    <td className="bg-brand/5 px-3 py-3 sm:px-5 sm:py-3.5">
                      <span className="flex items-center gap-2 text-text">
                        <CircleCheck className="size-4 shrink-0 text-brand" aria-hidden="true" />
                        {r[1]}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted sm:px-5 sm:py-3.5">
                      <span className="flex items-center gap-2">
                        <CircleX className="size-4 shrink-0 text-[#ff8a8a]/70" aria-hidden="true" />
                        {r[2]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      );
    case "counters":
      return (
        <Section>
          <SectionHeader title={b.title} />
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-stagger>
            {b.items.map((s) => (
              <div key={s.label} className="card p-6 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold text-brand" data-count={s.value}>
                    {s.value}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      );
    case "branch":
      return (
        <Section id={b.id}>
          <SectionHeader title={b.title} />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card grid content-start gap-5 p-6 sm:p-8" data-reveal>
              {b.rows.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <IconBox>
                    <Icon name={r.icon ? ICON_NAMES[r.icon] ?? r.icon : "pin"} />
                  </IconBox>
                  <div>
                    <h3 className="font-semibold">{r.title}</h3>
                    <Rich as="p" html={r.text} className="text-sm text-muted" />
                  </div>
                </div>
              ))}
              <Ctas ctas={b.ctas} />
            </div>
            {b.map ? (
              <div className="card min-h-[320px] overflow-hidden p-0" data-reveal>
                <iframe
                  src={b.map}
                  title={`Map — Rank Up Digitaly ${city} branch`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full min-h-[320px] border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180"
                />
              </div>
            ) : null}
          </div>
        </Section>
      );
    case "faq":
      return (
        <Section id="faq">
          <SectionHeader title={b.title} />
          <div className="mx-auto max-w-3xl">
            <Faq items={b.items} />
          </div>
        </Section>
      );
    case "ctaBand":
      return (
        <Section>
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-[radial-gradient(circle_at_50%_0%,rgba(57,255,20,0.25),transparent_60%)] px-6 py-14 text-center" data-reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">{b.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{b.text}</p>
            <Ctas ctas={b.ctas} center />
          </div>
        </Section>
      );
    case "contact":
      return (
        <Section id={b.id ?? "contact"}>
          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div data-reveal>
              <Badge>
                <MapPin className="size-3.5" aria-hidden="true" /> {city} Branch
              </Badge>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{b.title}</h2>
              <p className="mt-4 text-muted">{b.text}</p>
              <dl className="mt-6 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
                {b.counters.map((s) => (
                  <div key={s.label} className="card p-3 text-center sm:p-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="block font-display text-2xl font-bold text-brand">{s.value}</span>
                      <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="max-lg:order-first" data-reveal>
              <EnquiryForm
                context={`${courseName} (${city} branch)`}
                fields={b.fields.map((f, i) => ({
                  name: ["name", "phone", "email"][i] ?? `f${i}`,
                  label: f,
                  type: i === 1 ? "tel" : i === 2 ? "email" : "text",
                  required: i < 2,
                }))}
                selects={b.selects.map((s, i) => ({ name: `s${i}`, label: s.label, options: s.options }))}
                submit={b.submit}
                successText={`Our ${city} course advisor will call you with batch timings, fees and the current opening offer.`}
              />
            </div>
          </div>
        </Section>
      );
    default:
      return null;
  }
}

export function BranchCourseTemplate({ page, city, crumbs }: { page: BranchPage; city: string; crumbs: { name: string; path: string }[] }) {
  const hero = page.blocks.find((b) => b.type === "hero");
  const rest = page.blocks.filter((b) => b.type !== "hero");
  const courseName = hero?.type === "hero" ? hero.title : "Course";
  // One photo plan for the whole page, so pictures repeat only when nothing else fits. Letter cards (M/E/A/N), salary cards and
  // brand certification cards keep their own visuals.
  const aboutPhoto = photoFor(courseName);
  const used: (PhotoId | undefined)[] = [aboutPhoto];
  const plan: (PhotoId | undefined)[][] = [];
  for (const b of rest) {
    let photos: (PhotoId | undefined)[] = [];
    if (b.type === "about") photos = [aboutPhoto];
    else if (b.type === "cards" && !/certification/i.test(b.title) && !b.cards[0]?.label && !b.cards[0]?.note)
      photos = pickPhotos(b.cards.map((c) => c.title), courseName, used);
    used.push(...photos);
    plan.push(photos);
  }
  return (
    <>
      {hero?.type === "hero" ? (
        <section className="relative overflow-hidden pb-10 sm:pb-16 pt-28 sm:pt-44">
          <Container>
            <Breadcrumbs items={crumbs} />
            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <Badge>{hero.badge}</Badge>
                <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                  <span className="text-gradient">{hero.title}</span>
                </h1>
                <Rich as="p" html={hero.lead} className="mt-6 max-w-2xl text-lg text-muted" />
                <Ctas ctas={hero.ctas} />
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" data-stagger>
                  {hero.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-text/90">
                      <CircleCheck className="size-4 text-brand" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card overflow-hidden p-5 shadow-[0_40px_120px_-40px_rgba(57,255,20,0.5)]" data-reveal aria-hidden="true">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 text-xs text-muted">{city.toLowerCase()}-branch.ts</span>
                </div>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-brand/90">
                  {hero.code ?? DEFAULT_CODE}
                  <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-brand" />
                </pre>
              </div>
            </div>
          </Container>
          {hero.marquee.length ? (
            <div className="marquee mt-8 sm:mt-16 overflow-hidden border-y border-line bg-black/40 py-4">
              <ul className="marquee-track gap-10 pr-10">
                {[...hero.marquee, ...hero.marquee].map((m, i) => (
                  <li key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-text/80" aria-hidden={i >= hero.marquee.length}>
                    <span className="flex items-center gap-3">
                      <BrandLogos text={m} size="size-6" />
                      {m}
                    </span>
                    <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {rest.map((b, i) => (
        <Block key={i} b={b} courseName={courseName} city={city} photos={plan[i]} />
      ))}
    </>
  );
}
