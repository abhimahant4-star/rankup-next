import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCourse, getCourses } from "@/lib/content";
import { breadcrumbLd, courseLd, faqLd, pageMetadata, seoFor } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { CourseTemplate } from "./CourseTemplate";

type Section = "courses" | "languages";

/** Shared implementation for /courses/[slug] and /languages/[slug]. */
export function courseRoute(section: Section) {
  const generateStaticParams = () => getCourses(section).map((c) => ({ slug: c.slug }));

  async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = getCourse(section, decodeURIComponent(slug));
    if (!page) return {};
    return pageMetadata(page.meta, `/${section}/${page.slug}`);
  }

  async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getCourse(section, decodeURIComponent(slug));
    if (!page) notFound();
    const path = `/${section}/${page.slug}`;
    const crumbs = [
      { name: "Home", path: "/" },
      { name: page.hero.title, path },
    ];
    return (
      <>
        <CourseTemplate page={page} crumbs={crumbs} />
        <JsonLd data={courseLd({ name: page.hero.title, description: seoFor(path)?.description ?? page.meta.description, path, city: "Mohali / Chandigarh" })} />
        {page.faq ? <JsonLd data={faqLd(page.faq.items)} /> : null}
        <JsonLd data={breadcrumbLd(crumbs)} />
      </>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
