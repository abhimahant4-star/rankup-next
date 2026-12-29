import { Gem, GraduationCap, Headset, Tags, Users } from "lucide-react";
import type { Benefits, CoursePage, FaqMaster } from "@/lib/types";
import { waLink } from "@/lib/site";
import { Badge, Button, Chip, cleanLabel, IconBox, Rich, Section, SectionHeader } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { BrandLogos, BrandTiles } from "@/components/ui/BrandLogos";

export function BenefitsSection({ b }: { b: Benefits }) {
  return (
    <Section>
      <SectionHeader badge={b.badge} title={b.title} subtitle={b.subtitle} />
      <div className="swipe-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
        {b.cards.map((c) => (
          <article key={c.title} className="card card-hover flex gap-4 p-4 sm:p-5">
            <BrandTiles title={c.title} max={1}>
              <IconBox>
                <Icon name={c.icon} />
              </IconBox>
            </BrandTiles>
            <div>
              <h3 className="font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="card mt-8 overflow-hidden p-5 sm:mt-16 sm:p-10" data-reveal>
        <div className="mx-auto max-w-2xl text-center">
          <Badge>{b.steps.badge}</Badge>
          <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{b.steps.title}</h3>
          <Rich as="p" html={b.steps.text} className="mt-3 text-muted" />
        </div>
        <ol className="relative mt-7 grid gap-5 md:mt-10 md:grid-cols-4 md:gap-6" data-stagger>
          <span className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent md:block" aria-hidden="true" />
          {b.steps.items.map((s, i) => (
            <li key={s.title} className="relative max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4 md:text-center">
              <span className="relative grid size-12 max-md:row-span-2 md:mx-auto place-items-center rounded-full border border-brand bg-black font-display text-lg font-bold text-brand shadow-[0_0_24px_rgba(57,255,20,0.4)]">
                {i + 1}
              </span>
              <h4 className="font-bold md:mt-4">{s.title}</h4>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        {b.steps.trust ? <Rich as="p" html={b.steps.trust} className="mt-7 text-center text-sm text-muted sm:mt-10" /> : null}
      </div>
      {b.footer ? <Rich as="p" html={b.footer} className="mt-8 text-center text-sm text-muted" /> : null}
    </Section>
  );
}

export function GroupSection({ g, courseName }: { g: NonNullable<CoursePage["group"]>; courseName: string }) {
  return (
    <Section>
      <div className="text-center" data-reveal>
        <Badge>{g.badge}</Badge>
        <Rich as="h2" html={g.title} className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl" />
      </div>
      <div className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-brand/40 bg-gradient-to-br from-brand/15 via-black/40 to-accent/10 p-6 text-center sm:p-12" data-reveal>
        <div className="absolute -right-16 -top-16 size-48 glow text-brand/20" aria-hidden="true" />
        <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-brand text-brand-ink">
          <Users className="size-7" aria-hidden="true" />
        </span>
        <h3 className="relative mt-5 text-2xl font-bold sm:text-3xl">{g.discountTitle}</h3>
        <Rich as="p" html={g.discountText} className="relative mx-auto mt-4 max-w-2xl text-muted" />
        <div className="relative mt-7 flex justify-center">
          <Button href={waLink(`Hi Rank Up Digitaly, we are a group of 3+ students interested in the ${courseName}. Please share the group discount.`)}>
            <Tags className="size-4" aria-hidden="true" />
            {g.discountCta}
          </Button>
        </div>
      </div>

      {g.skills?.length ? (
        <div className="mt-10 sm:mt-16">
          <div className="mb-6 sm:mb-8 flex flex-col items-center gap-3 text-center" data-reveal>
            <h3 className="text-2xl font-bold">{g.skillsTitle}</h3>
            {g.skillsBadge ? <Badge>{g.skillsBadge}</Badge> : null}
          </div>
          <ul className="swipe-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {g.skills.map((s) => (
              <li key={s.name} className="card card-hover flex items-center gap-3 p-4">
                <BrandTiles title={`${s.name}. ${s.text}`} max={1}>
                  <IconBox>
                    <Icon name={s.icon} />
                  </IconBox>
                </BrandTiles>
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="block text-xs text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8 text-center sm:mt-14" data-reveal>
        <Button href="#contact">{cleanLabel(g.requestCta)}</Button>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted">{g.requestText}</p>
        {g.footer ? (
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted">
            <Gem className="size-4 shrink-0 text-brand" aria-hidden="true" />
            <Rich html={g.footer} />
          </p>
        ) : null}
      </div>
    </Section>
  );
}

export function FaqInfo({ info, help, courseName }: { info: FaqMaster["info"]; help: string; courseName: string }) {
  return (
    <aside className="grid content-start gap-4" data-stagger>
      {info.map((c) => (
        <div key={c.title} className="card p-5">
          <h3 className="flex items-center gap-2 font-bold">
            <GraduationCap className="size-5 text-brand" aria-hidden="true" />
            {c.title}
          </h3>
          {c.tags.length ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.tags.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          ) : null}
          {c.links.length ? (
            <ul className="mt-3 grid gap-1.5 text-sm text-muted">
              {c.links.map((l) => (
                <li key={l} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                  {l}
                  <BrandLogos text={l} />
                </li>
              ))}
            </ul>
          ) : null}
          {c.text ? <p className="mt-3 text-sm text-muted">{c.text}</p> : null}
        </div>
      ))}
      {help ? (
        <a
          href={waLink(`Hi Rank Up Digitaly, I have a question about the ${courseName}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="card card-hover flex min-h-14 items-center gap-3 border-line-strong p-5 font-semibold text-brand"
        >
          <Headset className="size-5 shrink-0" aria-hidden="true" />
          {help}
        </a>
      ) : null}
    </aside>
  );
}
