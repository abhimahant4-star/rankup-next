"use client";

import Link from "@/components/ui/SmartLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { BranchNames } from "./BranchNames";
import { BrandLogos } from "@/components/ui/BrandLogos";
import { BRANCH_MENU, NAV_GROUPS, SITE } from "@/lib/site";

/** One expandable row of the phone menu. Closed content stays in the page (crawlable) but can't be focused. */
function DrawerGroup({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div className="border-b border-line last:border-b-0">
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full items-center justify-between py-3.5 font-medium">
        {label}
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div hidden={!open}>{children}</div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [mobileBranch, setMobileBranch] = useState<string | null>(null);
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
  // Menus open on mouse hover. A tap also sends "enter", which would open the menu just before the click closes it.
  const hover = (label: string) => ({
    onPointerEnter: (e: PointerEvent) => e.pointerType === "mouse" && setOpen(label),
    onPointerLeave: (e: PointerEvent) => e.pointerType === "mouse" && setOpen(null),
  });
  const menuButton = (label: string) => (
    <button
      type="button"
      aria-expanded={open === label}
      onClick={() => setOpen(open === label ? null : label)}
      className="flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-2 text-sm font-medium transition-colors hover:text-brand xl:px-3"
    >
      {label}
      <ChevronDown className={`size-4 transition-transform ${open === label ? "rotate-180" : ""}`} aria-hidden="true" />
    </button>
  );
  const shown = (label: string) => (open === label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0");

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
            <BranchNames className="h-9" />
          </div>
        </div>

        <nav ref={navRef} aria-label="Main" className="relative mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="shrink-0" aria-label={`${SITE.name} — home`}>
            <Image src="/images/rank-logo.webp" alt={SITE.name} width={144} height={64} priority className="h-12 w-auto sm:h-14" />
          </Link>

          <ul className="hidden items-center lg:flex">
            <li>
              <Link href="/" className={`rounded-full px-2 py-2 text-sm font-medium hover:text-brand xl:px-3 ${isActive("/") ? "text-brand" : "text-text"}`}>
                Home
              </Link>
            </li>
            {/* Not "relative": the wide panel is centred on the whole bar and starts right under the button. */}
            <li {...hover("Branches")}>
              {menuButton("Branches")}
              <div className={`absolute left-1/2 top-[calc(50%+22px)] w-[800px] max-w-[calc(100vw-3rem)] -translate-x-1/2 pt-3 transition-all duration-200 ${shown("Branches")}`}>
                <div className="card grid max-h-[calc(100dvh-8.5rem)] grid-cols-3 gap-3 overflow-y-auto overscroll-contain !bg-[#0a100a] !bg-none p-4 shadow-2xl">
                  {BRANCH_MENU.map((b) => (
                    <div key={b.city} className="flex flex-col">
                      <Link href={b.hub} className="flex items-center gap-2 border-b border-line px-3 pb-2.5 pt-1 font-display font-bold hover:text-brand">
                        <MapPin className="size-4 text-brand" aria-hidden="true" /> {b.city}
                      </Link>
                      <ul className="py-1.5">
                        {b.courses.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className={`block rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-brand/10 hover:text-brand ${isActive(l.href) ? "text-brand" : "text-text/90"}`}
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={b.hub}
                        className="mt-auto flex min-h-10 items-center justify-center gap-2 rounded-xl border border-line-strong text-sm font-semibold text-brand transition-colors hover:bg-brand/10"
                      >
                        {b.city} Branch page <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </li>
            {NAV_GROUPS.map((g) => (
              <li key={g.label} className="relative" {...hover(g.label)}>
                {menuButton(g.label)}
                {/* Always in the DOM (links stay crawlable); shown on hover/click. */}
                <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ${shown(g.label)}`}>
                  <ul className="card grid w-64 gap-1 !bg-[#0a100a] !bg-none p-3 shadow-2xl">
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
                </div>
              </li>
            ))}
            <li>
              <Link href="/about" className={`rounded-full px-2 py-2 text-sm font-medium hover:text-brand xl:px-3 ${isActive("/about") ? "text-brand" : "text-text"}`}>
                About
              </Link>
            </li>
            <li>
              <Link href="/gallery" className={`rounded-full px-2 py-2 text-sm font-medium hover:text-brand xl:px-3 ${isActive("/gallery") ? "text-brand" : "text-text"}`}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/jobs" className={`rounded-full px-2 py-2 text-sm font-medium hover:text-brand xl:px-3 ${isActive("/jobs") ? "text-brand" : "text-text"}`}>
                Jobs
              </Link>
            </li>
            <li>
              <Link href="/blog" className={`rounded-full px-2 py-2 text-sm font-medium hover:text-brand xl:px-3 ${isActive("/blog") ? "text-brand" : "text-text"}`}>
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
          <DrawerGroup label="Branches" open={mobileGroup === "Branches"} onToggle={() => setMobileGroup(mobileGroup === "Branches" ? null : "Branches")}>
            <div className="mb-3 rounded-xl border border-line px-4">
              {BRANCH_MENU.map((b) => (
                <DrawerGroup key={b.city} label={b.city} open={mobileBranch === b.city} onToggle={() => setMobileBranch(mobileBranch === b.city ? null : b.city)}>
                  <ul className="pb-3">
                    <li>
                      <Link href={b.hub} className="flex min-h-11 items-center gap-2 text-sm font-semibold text-brand">
                        <MapPin className="size-4" aria-hidden="true" /> {b.city} Branch page
                      </Link>
                    </li>
                    {b.courses.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="flex items-center py-2.5 pl-3 text-sm text-muted hover:text-brand">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </DrawerGroup>
              ))}
            </div>
          </DrawerGroup>
          {NAV_GROUPS.map((g) => (
            <DrawerGroup key={g.label} label={g.label} open={mobileGroup === g.label} onToggle={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}>
              <ul className="pb-3">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-center gap-2 py-2.5 pl-3 text-sm text-muted hover:text-brand">
                      {l.label}
                      <BrandLogos text={l.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </DrawerGroup>
          ))}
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
