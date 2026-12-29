import Link from "@/components/ui/SmartLink";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { BrandLogos } from "./BrandLogos";

/** Renders sanitised rich text (strong/span/em/br/a) from the original copy. */
export function Rich({ html, as: Tag = "span", className = "" }: { html: string; as?: "span" | "p" | "h1" | "h2" | "h3" | "div"; className?: string }) {
  return <Tag className={`rt ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`relative py-11 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line-strong bg-brand/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-brand sm:tracking-[0.14em] ${className}`}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_10px_var(--brand)]" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`mb-7 max-w-3xl sm:mb-12 ${center ? "mx-auto text-center" : ""} ${className}`} data-reveal>
      {badge ? <Badge>{badge}</Badge> : null}
      <Rich as="h2" html={title} className="mt-4 text-3xl font-bold text-text sm:text-4xl lg:text-[2.75rem]" />
      {subtitle ? <Rich as="p" html={subtitle} className="mt-3 text-base text-muted sm:mt-4 sm:text-lg" /> : null}
    </div>
  );
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "ghost"; className?: string; external?: boolean };

export function Button({ href, children, variant = "primary", className = "", external }: BtnProps) {
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2";
  const styles =
    variant === "primary"
      ? "bg-brand text-brand-ink shadow-[0_0_0_0_rgba(57,255,20,0.5)] hover:shadow-[0_0_32px_-4px_rgba(57,255,20,0.7)] hover:-translate-y-0.5"
      : "border border-line-strong bg-white/[0.03] text-text hover:border-brand hover:text-brand";
  const content = (
    <>
      {children}
      {variant === "primary" ? <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /> : null}
    </>
  );
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}

/** Strips trailing arrows from the original CTA labels; the button draws its own. */
export const cleanLabel = (s: string) => s.replace(/\s*[→›»]\s*$/, "").trim();

export function StatGrid({ stats, className = "" }: { stats: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 ${className}`} data-reveal>
      {stats.map((s) => (
        <div key={s.label} className="bg-surface px-3 py-5 text-center sm:px-4 sm:py-6">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="block font-display text-3xl font-bold text-brand sm:text-4xl" data-count={s.value}>
              {s.value}
            </span>
            <span className="mt-1 block text-sm text-muted">{s.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Pill label. When the label names a brand ("Google Ads"), its official logo is shown before it. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm text-text/90">
      {typeof children === "string" ? <BrandLogos text={children} size="size-[18px]" /> : null}
      {children}
    </span>
  );
}

export function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="inline-grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-brand/10 text-brand shadow-[inset_0_0_20px_rgba(57,255,20,0.08)]">
      {children}
    </span>
  );
}
