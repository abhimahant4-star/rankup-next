"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Paths of the staff portal, which has its own layout and none of the marketing site's chrome. */
export const isPortalPath = (p: string) => /^\/(admin|teacher|login)(\/|$)/.test(p);

/** Renders the marketing-site chrome (header, footer, popups, animations) everywhere except the staff portal. */
export function SiteOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return isPortalPath(pathname) ? null : children;
}
