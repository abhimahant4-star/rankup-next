"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  CalendarCheck,
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Menu,
  ScanFace,
  Settings,
  UserPlus,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { api } from "./api";

const NAV = {
  admin: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/teachers", label: "All Teachers", icon: Users },
    { href: "/admin/teachers/new", label: "Add Teacher", icon: UserPlus },
    { href: "/admin/attendance", label: "Attendance", icon: CalendarDays },
    { href: "/admin/face", label: "Face Registration", icon: ScanFace },
    { href: "/admin/jobs", label: "Job Applications", icon: Briefcase },
    { href: "/admin/blog", label: "Blog", icon: Newspaper },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ],
  teacher: [
    { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
    { href: "/teacher/profile", label: "My Profile", icon: UserRound },
    { href: "/teacher/attendance", label: "Mark Attendance", icon: ScanFace },
    { href: "/teacher/history", label: "Attendance History", icon: CalendarCheck },
  ],
};

/** Dashboard frame: sidebar on desktop, top bar + slide-in drawer on phones. */
export function PortalShell({ role, name, children }: { role: "admin" | "teacher"; name: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const items = NAV[role];
  // The most specific matching item is active (so "Add Teacher" wins over "All Teachers" on its page).
  const active = items
    .filter((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function logout() {
    await api("/api/auth/logout", "POST").catch(() => {});
    router.replace("/login");
    router.refresh();
  }

  const nav = (
    <nav aria-label={role === "admin" ? "Admin" : "Teacher"} className="flex flex-1 flex-col gap-1 p-3">
      {items.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          aria-current={active === href ? "page" : undefined}
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-muted transition-colors hover:bg-white/5 hover:text-text aria-[current=page]:bg-brand/15 aria-[current=page]:text-brand"
        >
          <Icon className="size-5" aria-hidden="true" />
          {label}
        </Link>
      ))}
      <button
        type="button"
        onClick={logout}
        className="mt-auto flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
      >
        <LogOut className="size-5" aria-hidden="true" />
        Logout
      </button>
    </nav>
  );

  const brand = (
    <div className="flex items-center gap-3">
      <Image src="/images/rank-logo.webp" alt="Rank Up Digitaly" width={108} height={48} className="h-10 w-auto" />
      <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted">{role}</span>
    </div>
  );

  return (
    <div className="min-h-dvh bg-bg lg:grid lg:grid-cols-[260px_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-surface/70 lg:flex">
        <div className="border-b border-line p-5">{brand}</div>
        {nav}
        <div className="border-t border-line p-4 text-xs text-muted">
          Signed in as <span className="block truncate font-semibold text-text">{name}</span>
        </div>
      </aside>

      {/* Phone top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-2 backdrop-blur lg:hidden">
        {brand}
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid size-11 place-items-center rounded-xl border border-line">
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line p-4">
              {brand}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-xl">
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <p className="px-6 pt-4 text-xs text-muted">
              Signed in as <span className="font-semibold text-text">{name}</span>
            </p>
            {nav}
          </div>
        </div>
      ) : null}

      <div className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</div>
    </div>
  );
}
