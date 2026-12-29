import Link from "@/components/ui/SmartLink";
import Image from "next/image";
import { ArrowRight, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { BRANCH_LINKS, BRANCHES, COURSES, LANGUAGES, SERVICES, SITE, waLink, type NavLink } from "@/lib/site";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { FooterGroup } from "./FooterGroup";
import { BranchNames } from "./BranchNames";
import { SocialIcons } from "./SocialIcons";

const COMPANY: NavLink[] = [
  { label: "About", href: "/about" },
  ...BRANCH_LINKS,
  { label: "Gallery", href: "/gallery" },
  { label: "Jobs & Internships", href: "/jobs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];

const CONTACT: { icon: typeof Phone; text: string; text2?: string; href?: string }[] = [
  { icon: Phone, text: SITE.phone, href: SITE.phoneHref },
  { icon: Phone, text: SITE.phone2, href: SITE.phone2Href },
  { icon: Mail, text: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, text: "SCO 78, near Sohana Gurudwara, Mohali" },
  { icon: Clock, text: "Mon - Sat: 9:00 AM - 8:00 PM", text2: "Sunday: Closed" },
];

const linkClass = "inline-flex items-center gap-2.5 py-2.5 lg:py-1.5 text-sm text-muted transition-colors hover:text-brand";

function Heading({ children }: { children: string }) {
  return <h2 className="mb-4 text-sm font-semibold text-text max-sm:hidden">{children}</h2>;
}

// Slightly shorter names so every footer link stays on one line.
const SHORT: Record<string, string> = { "Full Stack Web Development": "Full Stack Development", "Computer Diploma Course": "Computer Diploma" };
const short = (label: string) => SHORT[label] ?? label;

function LinkList({ links, className = "", logos }: { links: NavLink[]; className?: string; logos?: boolean }) {
  return (
    <ul className={className}>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={linkClass}>
            {logos ? (
              <span className="inline-flex w-5 justify-center">
                {/* The SQL course teaches MySQL, so it uses that logo. */}
                <BrandLogos text={l.label.replace(/^SQL/, "MySQL")} max={1} />
              </span>
            ) : null}
            {short(l.label)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-8 border-t sm:mt-16 border-line bg-[#040704]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-4 pb-6 pt-8 sm:pb-28 sm:pt-12 sm:px-6 lg:pb-10 lg:pt-16">
        {/* Call to action */}
        <div className="flex flex-col gap-6 rounded-3xl border border-line-strong bg-gradient-to-r from-brand/15 via-brand/5 to-transparent p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-xl font-bold sm:text-2xl">Not sure which course is right for you?</p>
            <p className="mt-1.5 text-sm text-muted">Talk to our advisor or attend a free demo class before you decide.</p>
          </div>
          <div className="btn-row flex flex-wrap gap-3">
            <a
              href={waLink("Hi Rank Up Digitaly, please help me choose the right course.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-brand-ink transition-shadow hover:shadow-[0_0_28px_-4px_rgba(57,255,20,0.8)]"
            >
              <WhatsAppIcon className="size-4" /> Chat on WhatsApp
            </a>
            <Link href="/contact-us" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
              Book a Free Demo
            </Link>
          </div>
        </div>

        {/* Brand + links */}
        <div className="mt-8 grid gap-x-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-10 lg:mt-16 lg:grid-cols-[1.35fr_1.7fr_0.8fr_0.8fr] lg:gap-x-12">
          <div className="max-sm:mb-5 sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${SITE.name} — home`} className="inline-block">
              <Image src="/images/rank-logo.webp" alt={SITE.name} width={180} height={80} className="h-16 w-auto" />
            </Link>
            <ul className="mt-5 grid gap-1 text-sm text-muted lg:mt-6 lg:gap-3">
              {CONTACT.map(({ icon: I, text, text2, href }) => (
                <li key={text}>
                  {href ? (
                    <a href={href} className="flex items-start gap-3 py-2.5 transition-colors hover:text-brand lg:py-0">
                      <I className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" /> {text}
                    </a>
                  ) : (
                    <span className="flex items-start gap-3 py-2.5 lg:py-0">
                      <I className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>
                        {text}
                        {text2 ? <span className="mt-1 block">{text2}</span> : null}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <SocialIcons />
            </div>
          </div>

          <nav aria-label="Courses" className="sm:col-span-2 lg:col-span-1">
            <FooterGroup title="Courses in Mohali & Chandigarh">
              <Heading>{"Courses in Mohali & Chandigarh"}</Heading>
              <LinkList links={COURSES} className="grid grid-cols-2 gap-x-6" />
            </FooterGroup>
          </nav>

          <nav aria-label="Programming languages">
            <FooterGroup title="Programming Languages">
              <Heading>Languages</Heading>
              <LinkList links={LANGUAGES} className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6" logos />
            </FooterGroup>
          </nav>

          <nav aria-label="Company">
            <FooterGroup title="Company and Services">
              <Heading>Company</Heading>
              <LinkList links={COMPANY} className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6" />
              <h2 className="mb-4 mt-8 text-sm font-semibold text-text max-sm:mb-1 max-sm:mt-3">Services</h2>
              <LinkList links={SERVICES} className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6" />
            </FooterGroup>
          </nav>
        </div>

        {/* Branches */}
        <div className="grid sm:mt-12 sm:gap-5 lg:grid-cols-2">
          {BRANCHES.map((b) => (
            <nav key={b.key} aria-label={`${b.city} branch courses`} className="border-line bg-surface max-sm:bg-transparent sm:rounded-3xl sm:border sm:p-7">
              <FooterGroup title={`${b.city} Branch`}>
              <div className="flex items-center justify-between gap-4 sm:border-b sm:border-line sm:pb-4">
                <h2 className="max-sm:hidden flex flex-wrap items-center gap-2.5 text-lg font-bold">
                  <MapPin className="size-5 text-accent" aria-hidden="true" />
                  {b.city} Branch
                </h2>
                <Link href={b.hub} className="-my-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-brand">
                  View branch <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:mt-4">
                {b.courses.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={linkClass}>
                      <span>
                        {short(c.label)}
                        <span className="sr-only"> in {b.city}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              </FooterGroup>
            </nav>
          ))}
        </div>

        {/* Right padding keeps the text clear of the floating call/WhatsApp buttons. */}
        <div className="mt-6 flex flex-col gap-2 border-line pt-2 sm:mt-10 sm:border-t sm:pt-6 text-xs text-muted sm:flex-row sm:justify-between sm:pr-20">
          <p>© {new Date().getFullYear()} Rank Up Digitaly — Your Growth Partner</p>
          <div className="flex items-center gap-4">
            <BranchNames className="min-h-11" />
            {/* Staff portal: always a new tab, so the public site stays open. */}
            <a
              href="/admin"
              target="_blank"
              rel="noopener nofollow"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-3 font-semibold text-muted transition-colors hover:border-brand hover:text-brand"
            >
              <Lock className="size-3.5" aria-hidden="true" />
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
