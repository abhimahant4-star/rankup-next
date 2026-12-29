import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ScholarshipPopup } from "@/components/layout/ScholarshipPopup";
import { SiteOnly } from "@/components/layout/SiteOnly";
import { Motion } from "@/components/motion/Motion";
import { ParticleField } from "@/components/motion/Particles";
import { JsonLd } from "@/components/JsonLd";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SITE } from "@/lib/site";
import { organizationLd } from "@/lib/seo";
import { readJson } from "@/lib/content";
import type { Meta } from "@/lib/types";

const heading = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const home = readJson<{ meta: Meta }>("home.json");

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: home.meta.title, template: `%s | ${SITE.name}` },
  description: home.meta.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  formatDetection: { telephone: false },
  // Search Console verification tag carried over from the old homepage.
  verification: home.meta.googleSiteVerification ? { google: home.meta.googleSiteVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#030503",
  colorScheme: "dark",
  // Lets the phone action bar sit above the iPhone home indicator (env(safe-area-inset-bottom)).
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-ink">
          Skip to content
        </a>
        {/* Decorative background: grid, glow orbs and particle network. */}
        <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
          <div className="bg-grid absolute inset-0" />
          <div className="absolute -left-40 -top-40 size-[520px] glow text-brand/15" />
          <div className="absolute -right-40 top-1/3 size-[460px] glow text-accent/10" />
        </div>
        <SiteOnly>
          <ParticleField />
          <Header />
        </SiteOnly>
        <main id="main">{children}</main>
        <SiteOnly>
          <Footer />
          <FloatingActions />
          <ScholarshipPopup />
          <Motion />
          <GoogleAnalytics />
          <JsonLd data={organizationLd()} />
        </SiteOnly>
      </body>
    </html>
  );
}
