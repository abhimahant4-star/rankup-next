import Link from "@/components/ui/SmartLink";
import { ExternalLink, Newspaper, Plus, Search } from "lucide-react";
import { requireRole } from "@/lib/server/auth";
import { adminPosts, imageUrl } from "@/lib/server/blog";
import { formatDay } from "@/lib/time";
import { btn, Empty, inputCls, PageHeader, Panel, Pill, Table } from "@/components/portal/ui";

export const metadata = { title: "Blog" };

export default async function AdminBlogPage({ searchParams }: PageProps<"/admin/blog">) {
  await requireRole("admin");
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const posts = await adminPosts(q);
  const live = posts.filter((p) => p.status === "published").length;
  const day = (iso: string | null) => (iso ? formatDay(iso.slice(0, 10), { day: "numeric", month: "short", year: "numeric" }) : "—");

  return (
    <>
      <PageHeader
        title="Blog"
        text={`${live} published · ${posts.length - live} draft${posts.length - live === 1 ? "" : "s"}`}
        actions={
          <>
            <Link href="/blog" target="_blank" className={btn.secondary}>
              <ExternalLink className="size-4" aria-hidden="true" /> View blog
            </Link>
            <Link href="/admin/blog/new" className={btn.primary}>
              <Plus className="size-4" aria-hidden="true" /> New Post
            </Link>
          </>
        }
      />
      <Panel>
        <form role="search" className="mb-4 flex flex-wrap gap-2">
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Search posts</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input name="q" defaultValue={q} placeholder="Search by title or category" className={`${inputCls} pl-9`} />
          </label>
          <button className={btn.secondary}>Search</button>
        </form>
        {posts.length ? (
          <Table label="Blog posts" head={["Post", "Category", "Status", "Published", "Updated", ""]}>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link href={`/admin/blog/${p.id}`} className="flex items-center gap-3 hover:text-brand">
                    {p.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element -- uploaded image route
                      <img src={imageUrl(p.cover)} alt="" className="h-11 w-16 shrink-0 rounded-lg border border-line object-cover" />
                    ) : (
                      <span className="grid h-11 w-16 shrink-0 place-items-center rounded-lg bg-white/5 text-muted">
                        <Newspaper className="size-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block max-w-[320px] truncate font-medium">{p.title}</span>
                      <span className="block max-w-[320px] truncate text-xs text-muted">/blog/{p.slug}</span>
                    </span>
                  </Link>
                </td>
                <td>{p.category}</td>
                <td>{p.status === "published" ? (p.publishedAt && new Date(p.publishedAt) > new Date() ? <Pill tone="accent">Scheduled</Pill> : <Pill tone="brand">Published</Pill>) : <Pill tone="amber">Draft</Pill>}</td>
                <td>{day(p.publishedAt)}</td>
                <td>{day(p.updatedAt)}</td>
                <td className="whitespace-nowrap text-right">
                  {p.status === "published" ? (
                    <Link href={`/blog/${p.slug}`} target="_blank" className="mr-3 text-sm text-muted hover:text-brand">View</Link>
                  ) : null}
                  <Link href={`/admin/blog/${p.id}`} className="text-sm text-brand hover:underline">Edit</Link>
                </td>
              </tr>
            ))}
          </Table>
        ) : (
          <Empty
            icon={<Newspaper className="size-6" aria-hidden="true" />}
            title={q ? "No posts match your search" : "No blog posts yet"}
            text={q ? undefined : "Write your first article. Posts help people find the institute on Google."}
            action={!q ? <Link href="/admin/blog/new" className={btn.primary}>Write a post</Link> : undefined}
          />
        )}
      </Panel>
    </>
  );
}
