import { CircleCheck } from "lucide-react";
import type { ServicePage } from "@/lib/types";
import { Badge, Button, Container, Rich, Section, SectionHeader } from "@/components/ui/primitives";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { photoFor, pickPhotos } from "@/lib/photos";
import { Faq } from "@/components/ui/Faq";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { OurWork } from "@/components/sections/Shared";
import { LaunchContact } from "@/components/sections/LaunchContact";

export function ServiceTemplate({ page, crumbs }: { page: ServicePage; crumbs: { name: string; path: string }[] }) {
  const { hero, about, why, services, process, results, faq, final } = page;
  const servicePhotos = services.items.map((s) => photoFor(s.title));
  const whyPhotos = pickPhotos(why.cards.map((c) => c.title), page.meta.title, servicePhotos);
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <video className="absolute inset-0 -z-10 size-full object-cover opacity-25" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/videos/one.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/60 to-[var(--bg)]" aria-hidden="true" />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="max-w-4xl">
            <Badge>Services</Badge>
            <Rich as="h1" html={hero.title} className="hero-split mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl" />
            <div className="mt-6 grid max-w-3xl gap-4 text-lg text-muted">
              {hero.paragraphs.map((p) => (
                <Rich key={p} as="p" html={p} />
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              {hero.buttons.map((b, i) => (
                <Button key={b} href="#contact" variant={i === 0 ? "primary" : "ghost"}>
                  {b}
                </Button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section id="about">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <Rich as="h2" html={about.title} className="text-3xl font-bold sm:text-4xl" />
            <div className="mt-5 grid gap-4 text-muted">
              {about.paragraphs.map((p) => (
                <Rich key={p} as="p" html={p} />
              ))}
            </div>
            <ul className="mt-6 grid gap-3">
              {about.points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <CircleCheck className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  {p}
                  <BrandLogos text={p} size="size-5" />
                </li>
              ))}
            </ul>
            {about.cta ? (
              <div className="mt-8">
                <Button href="#contact">{about.cta}</Button>
              </div>
            ) : null}
          </div>
          <div className="card overflow-hidden p-2 shadow-[0_40px_120px_-40px_rgba(57,255,20,0.5)]" data-reveal>
            <video className="aspect-video w-full rounded-[14px] object-cover" autoPlay muted loop playsInline preload="none" aria-hidden="true">
              <source src="/videos/nine.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title={why.title} subtitle={why.text} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {why.cards.map((c, i) => (
            <article key={c.title} className="card card-hover group overflow-hidden">
              <CardPhoto id={whyPhotos[i]} />
              <div className="p-6">
              <span className="font-display text-sm font-bold text-brand/70">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="services">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
            <Badge>What we do</Badge>
            <Rich as="h2" html={services.title} className="mt-4 text-3xl font-bold sm:text-4xl" />
            <p className="mt-4 text-muted">{services.text}</p>
          </div>
          <div className="grid gap-4" data-stagger>
            {services.items.map((s) => (
              <article key={s.title} className="card card-hover group overflow-hidden">
                <CardPhoto id={photoFor(s.title)} className="aspect-[21/9]" />
                <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <BrandLogos text={`${s.title}. ${s.text}`} size="size-6" className="mt-0.5" />
                </div>
                <p className="mt-2 text-muted">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title={process.title} />
        <ol className="relative mx-auto grid max-w-3xl gap-5 border-l border-line-strong pl-8" data-stagger>
          {process.items.map((p) => (
            <li key={p.title} className="relative">
              <span className="absolute -left-[2.45rem] top-6 size-3 rounded-full bg-brand shadow-[0_0_16px_var(--brand)]" aria-hidden="true" />
              <div className="card p-6">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeader title={results.title} subtitle={results.text} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {results.items.map((r) => (
            <li key={r.label} className="card p-6">
              <span className="block font-display text-3xl font-bold text-brand">{r.value}</span>
              <span className="mt-2 block text-muted">{r.label}</span>
            </li>
          ))}
        </ul>
      </Section>

      <OurWork />

      <Section id="faq">
        <SectionHeader title={faq.title} />
        <div className="mx-auto max-w-3xl">
          <Faq items={faq.items} numbered />
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl border border-line-strong bg-[radial-gradient(circle_at_50%_0%,rgba(57,255,20,0.25),transparent_60%)] px-6 py-14 text-center" data-reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">{final.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">{final.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {final.buttons.map((b, i) => (
              <Button key={b} href="#contact" variant={i === 0 ? "primary" : "ghost"}>
                {b}
              </Button>
            ))}
          </div>
        </div>
      </Section>

      <LaunchContact context={page.meta.title} />
    </>
  );
}
