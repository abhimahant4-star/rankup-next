import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { findBranchPage, getBranchPages } from "@/lib/content";
import { breadcrumbLd, fixLdUrls, pageMetadata } from "@/lib/seo";
import { BRANCHES } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { BranchCourseTemplate } from "@/components/pages/BranchCourseTemplate";

// Root-level branch course URLs, e.g. /seo-course-in-patiala and /seo-course-in-kharar.
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANCHES.flatMap((b) => getBranchPages(b.key).map((p) => ({ slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = findBranchPage(slug);
  if (!found) return {};
  const { branch, page } = found;
  return pageMetadata(page.meta, `/${page.slug}`, {
    other: { "geo.region": "IN-PB", "geo.placename": branch.city },
  });
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const found = findBranchPage(slug);
  if (!found) notFound();
  const { branch, page } = found;
  const hero = page.blocks.find((b) => b.type === "hero");
  const name = hero?.type === "hero" ? hero.title : page.slug;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: `${branch.city} Branch`, path: branch.hub },
    { name, path: `/${page.slug}` },
  ];
  return (
    <>
      <BranchCourseTemplate page={page} city={branch.city} comingSoon={branch.comingSoon} crumbs={crumbs} />
      {page.jsonLd.map((ld, i) => (
        <JsonLd key={i} data={fixLdUrls(ld)} />
      ))}
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
