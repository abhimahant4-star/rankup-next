import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { COURSES, LANGUAGES, PATIALA, PATIALA_HUB, SERVICES, SITE } from "@/lib/site";
import { SocialIcons } from "./SocialIcons";

const c = (label: string, slug: string) => ({ label, href: `/courses/${slug}` });

// Link groups from the original footer, pointed at the real pages.
const TRENDING = [
  c("Full Stack Web Development", "best-full-stack-web-development-course-in-chandigarh"),
  c("Digital Marketing", "best-digital-marketing-course-in-chandigarh"),
  c("MERN Stack", "best-mern-stack-course-in-chandigarh"),
  c("MEAN Stack", "best-mean-stack-course-in-chandigarh"),
  c("React.js", "best-react-course-in-chandigarh"),
  c("Computer Course", "basic-computer-course-in-chandigarh"),
  c("Computer-Diploma", "best-computer-diploma-course-in-chandigarh"),
  c("AI Course", "best-ai-course-in-chandigarh"),
  c("Graphic-Designing", "graphic-designing-course-in-chandigarh"),
  c("UI UX Design", "ui-ux-design-course-in-chandigarh"),
  c("SEO Course", "seo-course-in-chandigarh"),
  c("Web Designing", "web-designing-course-in-chandigarh"),
];
const SKILL = [
  c("Graphic Designing", "graphic-designing-course-in-chandigarh"),
  c("Web Designing", "web-designing-course-in-chandigarh"),
  c("Digital Marketing", "best-digital-marketing-course-in-chandigarh"),
  c("SEO", "seo-course-in-chandigarh"),
];
const PROGRAMMING = [
  { label: "Python", href: "/languages/python-course-in-chandigarh" },
  { label: "Java", href: "/languages/java-course-in-chandigarh" },
  { label: "PHP", href: "/languages/php-course-in-chandigarh" },
  { label: "C & C++", href: "/languages/c++-training-in-chandigarh" },
  { label: "SQL", href: "/languages/sql-course-in-chandigarh" },
];

function Col({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand">{title}</h2>
      <ul className="grid gap-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-muted transition-colors hover:text-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tags({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-text">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="inline-block rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-brand hover:text-brand">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-line bg-black/60 backdrop-blur">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label={`${SITE.name} — home`}>
              <Image src="/images/rank-logo.webp" alt={SITE.name} width={180} height={80} className="h-16 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">🚀 Empowering businesses &amp; careers with next-gen web &amp; marketing solutions</p>
            <div className="mt-5">
              <SocialIcons />
            </div>
          </div>
          <Col title="Services" links={SERVICES} />
          <Col
            title="Company"
            links={[
              { label: "About", href: "/about" },
              { label: "Patiala Branch", href: PATIALA_HUB },
              { label: "Contact", href: "/contact-us" },
            ]}
          />
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-brand">Contact</h2>
            <ul className="grid gap-3 text-sm text-muted">
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-brand">
                  <Mail className="size-4 text-brand" aria-hidden="true" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-brand">
                  <Phone className="size-4 text-brand" aria-hidden="true" /> +91 6284686544
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-brand" aria-hidden="true" /> Mohali / Chandigarh
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-3">
          <Tags title="Trending Courses" links={TRENDING} />
          <Tags title="Skill Based Courses" links={SKILL} />
          <div className="grid gap-8">
            <Tags title="Programming Courses" links={PROGRAMMING} />
            <Tags title="Patiala Branch" links={PATIALA.slice(0, 6)} />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Rank Up Digitaly — Built for Ambitious Growth</p>
          <p>
            {COURSES.length + LANGUAGES.length} courses · Mohali · Chandigarh · Patiala
          </p>
        </div>
      </div>
    </footer>
  );
}
