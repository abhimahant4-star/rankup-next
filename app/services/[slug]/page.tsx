import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, getServices } from "@/lib/content";
import { breadcrumbLd, faqLd, pageMetadata, abs, orgId } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ServiceTemplate } from "@/components/pages/ServiceTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) return {};
  return pageMetadata(page.meta, `/services/${page.slug}`);
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) notFound();
  const path = `/services/${page.slug}`;
  const name = page.hero.title.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: name, path },
  ];
  return (
    <>
      <ServiceTemplate page={page} crumbs={crumbs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name,
          description: page.meta.description,
          url: abs(path),
          areaServed: ["Mohali", "Chandigarh"],
          provider: { "@id": orgId },
        }}
      />
      <JsonLd data={faqLd(page.faq.items)} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
