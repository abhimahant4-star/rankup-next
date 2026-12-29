import { Check, CircleCheck, CircleX, Clock, Mail, MapPin, Phone, Play, Sparkles } from "lucide-react";
import type { CoursePage } from "@/lib/types";
import { waLink } from "@/lib/site";
import { Badge, Button, Chip, cleanLabel, Container, IconBox, Rich, Section, SectionHeader, StatGrid } from "@/components/ui/primitives";
import { BrandLogos, BrandTiles } from "@/components/ui/BrandLogos";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { pickPhotos, photoFor } from "@/lib/photos";
import { Faq } from "@/components/ui/Faq";
import { Tabs } from "@/components/ui/Tabs";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Gallery, OurWork, Tagline, Testimonials } from "@/components/sections/Shared";
import { BenefitsSection, FaqInfo, GroupSection } from "@/components/sections/CourseSections";

const sameStats = (a?: { value: string }[], b?: { value: string }[]) => !!a && !!b && a.map((s) => s.value).join() === b.map((s) => s.value).join();
const infoIcon: Record<string, typeof Phone> = { "phone-alt": Phone, envelope: Mail, "map-marker-alt": MapPin, clock: Clock };

export function CourseTemplate({ page, crumbs }: { page: CoursePage; crumbs: { name: string; path: string }[] }) {
  const { hero, problem, highlights, why, curriculum, benefits, group, faq, contact } = page;
  const courseName = hero.title;
  const heroPhoto = photoFor(courseName) ?? "laptop-code";
  const highlightPhotos = pickPhotos(highlights?.cards.map((c) => c.title) ?? [], courseName, [heroPhoto]);
  const whyPhotos = pickPhotos(why?.cards.map((c) => c.title) ?? [], courseName, [heroPhoto, ...highlightPhotos]);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pb-8 sm:pb-16 pt-28 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Badge>{hero.badge.replace(/^[^\p{L}\p{N}#]+/u, "")}</Badge>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
                <span className="text-gradient">{hero.title}</span>
              </h1>
              <Rich as="p" html={hero.subtitle} className="mt-6 max-w-2xl text-lg text-muted" />
              <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 sm:mt-8" data-stagger>
                {hero.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text/90 sm:gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{f}</span>
                    <BrandLogos text={f} />
                  </li>
                ))}
              </ul>
              <div className="btn-row mt-9 flex flex-wrap gap-3">
                {hero.ctas[0] ? <Button href="#contact">{cleanLabel(hero.ctas[0])}</Button> : null}
                {hero.ctas[1] ? (
                  <Button href={waLink(`Hi Rank Up Digitaly, please share the ${courseName} curriculum.`)} variant="ghost">
                    {cleanLabel(hero.ctas[1])}
                  </Button>
                ) : null}
              </div>
            </div>

            <div className="relative" data-reveal>
              <div className="card overflow-hidden p-6 shadow-[0_40px_120px_-40px_rgba(57,255,20,0.5)]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </div>
                <div className="relative mt-5 grid aspect-video place-items-center overflow-hidden rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,20,0.22),transparent_60%)]">
                  <CardPhoto id={heroPhoto} className="!absolute inset-0 !aspect-auto border-0 opacity-70" />
                  <span className="relative grid size-16 place-items-center rounded-full bg-brand text-brand-ink shadow-[0_0_40px_rgba(57,255,20,0.7)]">
                    <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-xs text-text">{hero.mediaText}</span>
                </div>
                <ul className="mt-5 grid gap-3">
                  {hero.cards.map((c, i) => (
                    <li key={c.title} className="flex items-center gap-3 rounded-xl border border-line bg-black/30 p-3" style={{ animation: `float ${5 + i}s ease-in-out ${i * 0.6}s infinite` }}>
                      <BrandTiles title={c.title} max={1}>
                        <IconBox>
                          <Sparkles className="size-5" aria-hidden="true" />
                        </IconBox>
                      </BrandTiles>
                      <span>
                        <span className="block text-sm font-semibold">{c.title}</span>
                        <span className="block text-xs text-muted">{c.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <StatGrid stats={hero.stats} className="mt-14" />
        </Container>
      </section>

      {/* PROBLEM / SOLUTION */}
      {problem ? (
        <Section>
          <SectionHeader badge={problem.badge} title={problem.title} subtitle={problem.subtitle} />
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              { title: problem.problemTitle, items: problem.problems, bad: true },
              { title: problem.solutionTitle, items: problem.solutions, bad: false },
            ].map((side) => (
              <div key={side.title} className={`card p-6 sm:p-8 ${side.bad ? "" : "border-line-strong shadow-[0_30px_80px_-40px_rgba(57,255,20,0.45)]"}`} data-reveal>
                <h3 className="flex items-center gap-3 text-2xl font-bold">
                  {side.bad ? <CircleX className="size-7 text-[#ff6b6b]" aria-hidden="true" /> : <CircleCheck className="size-7 text-brand" aria-hidden="true" />}
                  {side.title}
                </h3>
                <ul className="mt-6 grid gap-5">
                  {side.items.map((it) => (
                    <li key={it.title} className="flex gap-4">
                      <span className={`mt-1 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${side.bad ? "bg-[#ff6b6b]/15 text-[#ff8a8a]" : "bg-brand/15 text-brand"}`}>
                        {side.bad ? "!" : <Check className="size-3.5" aria-hidden="true" />}
                      </span>
                      <span>
                        <h4 className="font-semibold">{it.title}</h4>
                        <p className="mt-1 text-sm text-muted">{it.text}</p>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {!sameStats(problem.stats, hero.stats) ? <StatGrid stats={problem.stats} className="mt-10" /> : null}
          {problem.cta ? (
            <div className="mt-7 text-center sm:mt-12" data-reveal>
              <Button href="#contact">{cleanLabel(problem.cta.label)}</Button>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted">{problem.cta.text}</p>
            </div>
          ) : null}
        </Section>
      ) : null}

      {/* HIGHLIGHTS */}
      {highlights ? (
        <Section>
          <SectionHeader badge={highlights.badge} title={highlights.title} subtitle={highlights.subtitle} />
          <div className="swipe grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {highlights.cards.map((c, i) => (
              <article key={c.title} className="card card-hover group flex flex-col overflow-hidden">
                <CardPhoto id={highlightPhotos[i]} />
                <div className="flex flex-1 flex-col p-6">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-display text-sm font-bold text-brand/70">{String(i + 1).padStart(2, "0")}</span>
                  <BrandLogos text={c.title} size="size-7" />
                </span>
                <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{c.text}</p>
                {c.tag ? <span className="mt-5 w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{c.tag}</span> : null}
                </div>
              </article>
            ))}
          </div>
          {!sameStats(highlights.stats, hero.stats) ? <StatGrid stats={highlights.stats} className="mt-10" /> : null}
        </Section>
      ) : null}

      {/* WHY CHOOSE US */}
      {why ? (
        <Section>
          <SectionHeader badge={why.badge} title={why.title} subtitle={why.subtitle} />
          <div className="grid gap-6 *:min-w-0 lg:grid-cols-[1.4fr_1fr]">
            <div className="swipe grid gap-4 sm:grid-cols-2" data-stagger>
              {why.cards.map((c, i) => (
                <article key={c.title} className="card card-hover group overflow-hidden">
                  <CardPhoto id={whyPhotos[i]} />
                  <div className="p-6">
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted">{c.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="card flex flex-col border-line-strong lg:sticky lg:top-28 lg:self-start p-5 sm:p-8 shadow-[0_30px_90px_-40px_rgba(57,255,20,0.5)]" data-reveal>
              <div>
                <h3 className="text-2xl font-bold">{why.impact.title}</h3>
                <p className="mt-2 text-muted">{why.impact.text}</p>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {why.impact.stats.map((s) => (
                    <li key={s.label} className="rounded-xl border border-line bg-black/30 p-4">
                      <span className="block font-display text-3xl font-bold text-brand" data-count={s.value}>
                        {s.value}
                      </span>
                      <span className="text-xs text-muted">{s.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {why.impact.ratingTitle ? (
                <div className="mt-6 rounded-xl bg-brand/10 p-4">
                  <p className="font-semibold text-text">{why.impact.ratingTitle}</p>
                  <p className="mt-1 text-sm text-muted">{why.impact.ratingText}</p>
                </div>
              ) : null}
            </aside>
          </div>
        </Section>
      ) : null}

      {/* CURRICULUM */}
      {curriculum ? (
        <Section id="curriculum">
          <SectionHeader badge={curriculum.badge} title={curriculum.title} subtitle={curriculum.subtitle} />
          <Tabs
            tabs={curriculum.tabs.map((t) => ({
              name: t.name,
              content: (
                <div className="swipe grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {t.modules.map((m) => (
                    <article key={m.title} className="card card-hover flex flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand font-display font-bold text-brand-ink">{m.number}</span>
                        <h3 className="flex-1 text-lg font-bold">{m.title}</h3>
                        <BrandLogos text={m.title} size="size-6" max={3} />
                      </div>
                      {m.subtitle ? <p className="mt-2 text-xs text-muted">{m.subtitle}</p> : null}
                      <ul className="mt-4 grid flex-1 gap-2">
                        {m.topics.map((tp) => (
                          <li key={tp} className="flex gap-2 text-sm text-text/85">
                            <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                            <span className="flex-1">{tp}</span>
                            <BrandLogos text={tp} />
                          </li>
                        ))}
                      </ul>
                      {m.tag ? <span className="mt-5 w-fit rounded-full border border-line px-3 py-1 text-xs text-muted">{m.tag}</span> : null}
                    </article>
                  ))}
                </div>
              ),
            }))}
          />
          {curriculum.cta ? (
            <div className="mt-12 text-center" data-reveal>
              <Button href={waLink(`Hi Rank Up Digitaly, please send me the full ${courseName} curriculum.`)}>{cleanLabel(curriculum.cta.label)}</Button>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted">{curriculum.cta.text}</p>
            </div>
          ) : null}
        </Section>
      ) : null}

      {benefits ? <BenefitsSection b={benefits} /> : null}
      {group ? <GroupSection g={group} courseName={courseName} /> : null}

      <Gallery />
      <Testimonials />
      <OurWork />

      {/* FAQ */}
      {faq ? (
        <Section id="faq">
          <SectionHeader badge={faq.badge} title={faq.title} />
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <Faq items={faq.items} />
            <FaqInfo info={faq.info} help={faq.help} courseName={courseName} />
          </div>
        </Section>
      ) : null}

      {/* CONTACT */}
      {contact ? (
        <Section id="contact">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div data-reveal>
              <Badge>{contact.badge}</Badge>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                {contact.title}
                <span className="mt-2 block text-xl font-semibold text-brand sm:text-2xl">{contact.titleSub}</span>
              </h2>
              <div className="mt-6 grid gap-4 text-muted">
                {contact.paragraphs.map((p) => (
                  <Rich key={p} as="p" html={p} />
                ))}
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {contact.tags.map((t) => (
                  <li key={t}>
                    <Chip>{t}</Chip>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {contact.info.map((c) => {
                  const I = infoIcon[c.icon ?? ""] ?? Phone;
                  return (
                    <div key={c.title} className="card flex gap-4 p-5">
                      <IconBox>
                        <I className="size-5" aria-hidden="true" />
                      </IconBox>
                      <div>
                        <h3 className="font-semibold">{c.title}</h3>
                        {c.lines.map((l) => (
                          <p key={l} className="text-sm text-muted">
                            {l}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {contact.trust.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm text-text/90">
                    <CircleCheck className="size-4 text-brand" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="max-lg:order-first" data-reveal>
              <EnquiryForm
                context={courseName}
                title={contact.form.title}
                text={contact.form.text}
                fields={[
                  { name: "name", label: "Full Name", required: true },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone Number", type: "tel", required: true },
                  { name: "message", label: "Your Query", type: "textarea" },
                ]}
                selects={[{ name: "course", label: "Select Your Course", options: contact.form.courses }]}
                consent={contact.form.consent}
                submit={contact.form.submit}
                secure={contact.form.secure}
                successTitle={contact.form.successTitle}
                successText={contact.form.successText}
              />
            </div>
          </div>
          <div className="card mt-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between" data-reveal>
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <MapPin className="size-5 text-brand" aria-hidden="true" />
                {contact.location.title}
              </h3>
              <p className="text-sm text-muted">{contact.location.text}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {contact.location.lines.map((l) => (
                <li key={l}>
                  <Chip>{l}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      <Tagline text={page.tagline} />
    </>
  );
}
