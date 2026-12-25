"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { NAV_GROUPS, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [stuck, setStuck] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, per React docs), outside click and Escape.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setDrawer(false);
  }
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${stuck ? "bg-[#050805]/95 shadow-[0_10px_40px_-20px_rgba(57,255,20,0.35)]" : "bg-transparent"}`}
      >
        <div className={`hidden border-b border-line text-xs text-muted transition-all md:block ${stuck ? "h-0 overflow-hidden opacity-0" : "h-9 opacity-100"}`}>
          <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between px-6">
            <div className="flex items-center gap-6">
              <a href={SITE.phoneHref} className="flex h-9 items-center gap-1.5 hover:text-brand">
                <Phone className="size-3.5 text-brand" aria-hidden="true" /> {SITE.phone}
              </a>
              <a href={SITE.phone2Href} className="hidden h-9 items-center gap-1.5 hover:text-brand lg:flex">
                <Phone className="size-3.5 text-brand" aria-hidden="true" /> {SITE.phone2}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex h-9 items-center gap-1.5 hover:text-brand">
                <Mail className="size-3.5 text-brand" aria-hidden="true" /> {SITE.email}
              </a>
            </div>
            <span>Mohali · Patiala · Kharar</span>
          </div>
        </div>

        <nav ref={navRef} aria-label="Main" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="shrink-0" aria-label={`${SITE.name} — home`}>
            <Image src="/images/rank-logo.webp" alt={SITE.name} width={144} height={64} priority className="h-12 w-auto sm:h-14" />
          </Link>

          <ul className="hidden items-center lg:flex">
            {/* The logo also links home, so this item waits for wider screens. */}
            <li className="hidden xl:block">
              <Link href="/" className={`rounded-full px-1.5 py-2 text-sm font-medium hover:text-brand xl:px-2 ${isActive("/") ? "text-brand" : "text-text"}`}>
                Home
              </Link>
            </li>
            {NAV_GROUPS.map((g, i) => {
              const expanded = open === g.label;
              const wide = g.links.length > 6;
              return (
                <li key={g.label} className="relative" onMouseEnter={() => setOpen(g.label)} onMouseLeave={() => setOpen(null)}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : g.label)}
                    className={`flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-1.5 text-sm xl:px-2 font-medium transition-colors hover:text-brand ${
                      g.branch ? "text-accent" : "text-text"
                    }`}
                  >
                    {g.label}
                    <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  {/* Always in the DOM (links stay crawlable); shown on hover/click. */}
                  <div
                    className={`absolute top-full pt-3 transition-all duration-200 ${
                      // The first menu opens from its left edge on small laptops; centred, it would run off the screen.
                      i === 0 ? "left-0 xl:left-1/2 xl:-translate-x-1/2" : "left-1/2 -translate-x-1/2"
                    } ${
                      expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className={`card bg-black/90 p-3 shadow-2xl ${wide ? "w-[520px]" : "w-64"}`}>
                      <ul className={`grid gap-1 ${wide ? "grid-cols-2" : ""}`}>
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-brand/10 hover:text-brand ${isActive(l.href) ? "text-brand" : "text-text/90"}`}
                            >
                              {l.label}
                              <BrandLogos text={l.label} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {g.all ? (
                        <Link
                          href={g.all.href}
                          className="mt-2 block rounded-lg border border-line-strong px-3 py-2.5 text-center text-sm font-semibold text-brand hover:bg-brand/10"
                        >
                          {g.all.label} →
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
            <li>
              <Link href="/about" className={`rounded-full px-1.5 py-2 text-sm font-medium hover:text-brand xl:px-2 ${isActive("/about") ? "text-brand" : "text-text"}`}>
                About
              </Link>
            </li>
            {/* Ten items do not fit on small laptops; there Gallery is reached from the footer. */}
            <li className="hidden xl:block">
              <Link href="/gallery" className={`rounded-full px-1.5 py-2 text-sm font-medium hover:text-brand xl:px-2 ${isActive("/gallery") ? "text-brand" : "text-text"}`}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/jobs" className={`rounded-full px-1.5 py-2 text-sm font-medium hover:text-brand xl:px-2 ${isActive("/jobs") ? "text-brand" : "text-text"}`}>
                Jobs
              </Link>
            </li>
            <li>
              <Link href="/blog" className={`rounded-full px-1.5 py-2 text-sm font-medium hover:text-brand xl:px-2 ${isActive("/blog") ? "text-brand" : "text-text"}`}>
                Blog
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact-us"
              className="hidden min-h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-brand-ink transition-shadow hover:shadow-[0_0_28px_-4px_rgba(57,255,20,0.8)] sm:inline-flex"
            >
              Contact
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line-strong text-text lg:hidden"
              aria-label="Open menu"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer. Must stay outside <header>: its backdrop blur would trap this fixed layer inside the bar. */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <div className={`absolute inset-0 bg-black/70 transition-opacity ${drawer ? "opacity-100" : "opacity-0"}`} onClick={() => setDrawer(false)} />
        <div
          role="dialog"
          data-lenis-prevent
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-line bg-[#050805] p-5 transition-transform duration-300 ${
            drawer ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-lg font-bold">Menu</span>
            <button type="button" className="grid size-11 place-items-center rounded-full border border-line-strong" aria-label="Close menu" onClick={() => setDrawer(false)}>
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <Link href="/" className="border-b border-line py-3.5 font-medium">
            Home
          </Link>
          {NAV_GROUPS.map((g) => {
            const ex = mobileGroup === g.label;
            return (
              <div key={g.label} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={ex}
                  onClick={() => setMobileGroup(ex ? null : g.label)}
                  className="flex w-full items-center justify-between py-3.5 font-medium"
                >
                  <span className={g.branch ? "text-accent" : ""}>
                    {g.label}
                  </span>
                  <ChevronDown className={`size-4 transition-transform ${ex ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <ul className={`grid overflow-hidden transition-all ${ex ? "max-h-[800px] pb-3" : "max-h-0"}`}>
                  {g.all ? (
                    <li>
                      <Link href={g.all.href} className="block py-2.5 pl-3 text-sm font-semibold text-brand">
                        {g.all.label}
                      </Link>
                    </li>
                  ) : null}
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex items-center gap-2 py-2.5 pl-3 text-sm text-muted hover:text-brand">
                        {l.label}
                        <BrandLogos text={l.label} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <Link href="/about" className="border-b border-line py-3.5 font-medium">
            About
          </Link>
          <Link href="/gallery" className="border-b border-line py-3.5 font-medium">
            Gallery
          </Link>
          <Link href="/jobs" className="border-b border-line py-3.5 font-medium">
            Jobs
          </Link>
          <Link href="/blog" className="border-b border-line py-3.5 font-medium">
            Blog
          </Link>
          <Link href="/contact-us" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brand font-semibold text-brand-ink">
            Contact Us
          </Link>
          <a href={SITE.phoneHref} className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong font-semibold">
            <Phone className="size-4" aria-hidden="true" /> {SITE.phone}
          </a>
          <a href={SITE.phone2Href} className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong font-semibold">
            <Phone className="size-4" aria-hidden="true" /> {SITE.phone2}
          </a>
        </div>
      </div>
    </>
  );
}
