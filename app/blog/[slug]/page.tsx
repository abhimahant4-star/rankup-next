import type { Metadata } from "next";
import Link from "@/components/ui/SmartLink";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, UserRound } from "lucide-react";
import { FacebookIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { abs, breadcrumbLd, ogImage, orgId } from "@/lib/seo";
import { publishedPost, publishedPosts, relatedPosts } from "@/lib/server/blog";
import { plainText, renderMarkdown } from "@/lib/markdown";
import { SITE } from "@/lib/site";
import { Badge, Button, Container, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PostCard, postDate } from "@/components/blog/PostCard";

// Prerendered at build, rebuilt in the background every 10 minutes, and at once when the admin saves the post.
export const revalidate = 600;

export async function generateStaticParams() {
  try {
    return (await publishedPosts()).map((p) => ({ slug: p.slug }));
  } catch {
    return []; // database unreachable at build: pages are rendered on first visit instead
  }
}

const cover = (id: string) => abs(`/api/blog-image/${id}`);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await publishedPost((await params).slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const path = `/blog/${post.slug}`;
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.cover ? { url: cover(post.cover), alt: post.coverAlt || post.title } : { url: abs(ogImage("/blog")), width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    keywords: post.tags,
    alternates: { canonical: abs(path) },
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      siteName: SITE.name,
      locale: "en_IN",
      url: abs(path),
      title,
      description,
      images: [image],
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await publishedPost((await params).slug);
  if (!post) notFound();
  const { html, headings } = renderMarkdown(post.content);
  const related = await relatedPosts(post);
  const path = `/blog/${post.slug}`;
  const url = abs(path);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];
  const share = [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`, icon: <WhatsAppIcon className="size-4" /> },
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, icon: <LinkedInIcon className="size-4" /> },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, icon: <FacebookIcon className="size-4" /> },
  ];

  return (
    <>
      <section className="pb-6 pt-28 sm:pt-44">
        <Container>
          <div className="mx-auto max-w-4xl">
          <Breadcrumbs items={crumbs} />
          <Badge>{post.category}</Badge>
          <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg text-muted">{post.excerpt}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-1.5"><UserRound className="size-4" aria-hidden="true" /> {post.author}</span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden="true" />
              <time dateTime={post.publishedAt ?? undefined}>{postDate(post.publishedAt)}</time>
            </span>
            <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden="true" /> {post.readingMinutes} min read</span>
          </p>
          </div>
        </Container>
        {post.cover ? (
          <Container className="mt-10">
            {/* eslint-disable-next-line @next/next/no-img-element -- images come from the blog image route */}
            <img src={`/api/blog-image/${post.cover}`} alt={post.coverAlt || ""} fetchPriority="high" className="mx-auto aspect-[16/9] w-full max-w-5xl rounded-3xl border border-line object-cover" />
          </Container>
        ) : null}
      </section>

      <Section className="!pt-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            <article className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
            {post.tags.length ? (
              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">#{t}</li>
                ))}
              </ul>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <span className="mr-2 text-sm text-muted">Share:</span>
              {share.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-line-strong hover:border-brand hover:text-brand">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <aside className="grid content-start gap-6 lg:sticky lg:top-28 lg:self-start">
            {headings.length >= 3 ? (
              <nav aria-label="On this page" className="card p-5">
                <p className="text-sm font-semibold">On this page</p>
                <ol className="mt-2 grid text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className={h.depth === 3 ? "pl-4" : ""}>
                      <a href={`#${h.id}`} className="block py-2 text-muted hover:text-brand lg:py-1">{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div className="card p-6">
              <p className="font-display text-xl font-bold">Learn this with mentors</p>
              <p className="mt-2 text-sm text-muted">Practical classes in Mohali, Patiala and Kharar. Free demo class and placement support.</p>
              <div className="mt-5 grid gap-2">
                <Button href="/contact-us">Book a Free Demo</Button>
                <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi, I read "${post.title}" and want to know about your courses.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong text-sm font-semibold hover:border-brand hover:text-brand">
                  <WhatsAppIcon className="size-4 text-[#25d366]" /> WhatsApp us
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {related.length ? (
        <Section className="!pt-4">
          <h2 className="mb-8 text-3xl font-bold">Keep reading</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/blog" className="inline-flex min-h-11 items-center px-4 text-sm font-semibold text-brand hover:underline">See all articles →</Link>
          </div>
        </Section>
      ) : null}

      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          url,
          headline: post.title,
          description: post.seoDescription || post.excerpt,
          image: post.cover ? [cover(post.cover)] : [abs(ogImage("/blog"))],
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          author: post.author === "Rank Up Digitaly Team" ? { "@id": orgId } : { "@type": "Person", name: post.author, worksFor: { "@id": orgId } },
          publisher: { "@id": orgId },
          articleSection: post.category,
          keywords: post.tags.join(", "),
          wordCount: plainText(post.content).split(" ").filter(Boolean).length,
          inLanguage: "en-IN",
          isPartOf: { "@id": `${abs("/blog")}#blog` },
        }}
      />
    </>
  );
}
