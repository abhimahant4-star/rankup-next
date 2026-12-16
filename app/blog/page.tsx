import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import { abs, breadcrumbLd, orgId, pageMetadata } from "@/lib/seo";
import { publishedPosts } from "@/lib/server/blog";
import { Badge, Button, Container, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { BlogList } from "@/components/blog/BlogList";
import { SITE } from "@/lib/site";

// Static page, refreshed in the background at most every 10 minutes, and at once when a post is published (refreshBlog).
export const revalidate = 600;

export const metadata: Metadata = pageMetadata(
  {
    title: "Blog | Digital Marketing, Web Development & Career Tips - Rank Up Digitaly",
    description: "Practical guides on digital marketing, SEO, web development, AI and IT careers from the trainers at Rank Up Digitaly, Mohali.",
  },
  "/blog",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export default async function BlogPage() {
  const posts = await publishedPosts();
  return (
    <>
      <section className="pb-4 pt-36 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <Badge>Blog</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
            Learn, grow and <span className="text-gradient">rank up</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Practical guides on digital marketing, SEO, web development, AI and IT careers, written by our trainers in Mohali.
          </p>
        </Container>
      </section>
      <Section className="!pt-8">
        {posts.length ? (
          <BlogList posts={posts} />
        ) : (
          <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <Newspaper className="size-10 text-brand" aria-hidden="true" />
            <h2 className="text-2xl font-bold">First articles are being written</h2>
            <p className="max-w-md text-muted">Meanwhile, talk to our counsellors about the right course for you.</p>
            <div className="mt-3">
              <Button href="/contact-us">Book a Free Demo</Button>
            </div>
          </div>
        )}
      </Section>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${abs("/blog")}#blog`,
          name: `${SITE.name} Blog`,
          url: abs("/blog"),
          inLanguage: "en-IN",
          publisher: { "@id": orgId },
          blogPost: posts.slice(0, 20).map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: abs(`/blog/${p.slug}`),
            datePublished: p.publishedAt,
            ...(p.cover ? { image: abs(`/api/blog-image/${p.cover}`) } : {}),
          })),
        }}
      />
    </>
  );
}
