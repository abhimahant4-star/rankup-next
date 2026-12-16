import type { Metadata } from "next";
import { requireRole } from "@/lib/server/auth";
import { isDbConfigured } from "@/lib/server/db";
import { PortalShell } from "@/components/portal/PortalShell";
import { DbMissing } from "@/components/portal/DbMissing";

export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s | Admin | Rank Up Digitaly" },
  robots: { index: false, follow: false },
};

export default async function Layout({ children }: LayoutProps<"/admin">) {
  if (!isDbConfigured()) return <DbMissing />;
  const user = await requireRole("admin");
  return (
    <div className="portal">
      <PortalShell role="admin" name={user.name}>
        {children}
      </PortalShell>
    </div>
  );
}
