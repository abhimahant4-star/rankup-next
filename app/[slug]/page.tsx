import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPatialaPage, getPatialaPages } from "@/lib/content";
import { breadcrumbLd, fixLdUrls, pageMetadata } from "@/lib/seo";
import { PATIALA_HUB } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { PatialaTemplate } from "@/components/pages/PatialaTemplate";

// Root-level Patiala course URLs (e.g. /seo-course-in-patiala), as declared by each page's canonical tag.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPatialaPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPatialaPage(slug);
  if (!page) return {};
  return pageMetadata(page.meta, `/${page.slug}`, {
    other: { "geo.region": "IN-PB", "geo.placename": "Patiala" },
  });
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPatialaPage(slug);
  if (!page) notFound();
  const hero = page.blocks.find((b) => b.type === "hero");
  const name = hero?.type === "hero" ? hero.title : page.slug;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Patiala Branch", path: PATIALA_HUB },
    { name, path: `/${page.slug}` },
  ];
  return (
    <>
      <PatialaTemplate page={page} crumbs={crumbs} />
      {page.jsonLd.map((ld, i) => (
        <JsonLd key={i} data={fixLdUrls(ld)} />
      ))}
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
