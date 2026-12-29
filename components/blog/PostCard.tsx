import Link from "@/components/ui/SmartLink";
import { CalendarDays, Clock, Newspaper } from "lucide-react";
import type { PostCard as Post } from "@/lib/server/blog";

export const postDate = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric" }).format(new Date(iso)) : "";

/** Blog post card for the blog index and "related posts". */
export function PostCard({ post, priority }: { post: Post; priority?: boolean }) {
  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <Link href={`/blog/${post.slug}`} className="flex flex-1 flex-col" aria-label={post.title}>
        <div className="aspect-[16/9] overflow-hidden bg-white/5">
          {post.cover ? (
            // eslint-disable-next-line @next/next/no-img-element -- images come from the blog image route
            <img
              src={`/api/blog-image/${post.cover}`}
              alt={post.coverAlt || ""}
              loading={priority ? "eager" : "lazy"}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span className="grid size-full place-items-center text-brand/40">
              <Newspaper className="size-12" aria-hidden="true" />
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <span className="w-fit rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{post.category}</span>
          <h3 className="mt-3 text-xl font-bold leading-snug group-hover:text-brand">{post.title}</h3>
          <p className="mt-2 mb-auto line-clamp-3 text-sm text-muted">{post.excerpt}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              <time dateTime={post.publishedAt ?? undefined}>{postDate(post.publishedAt)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readingMinutes} min read
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
