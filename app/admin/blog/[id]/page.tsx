import { notFound } from "next/navigation";
import { requireRole } from "@/lib/server/auth";
import { connectDb } from "@/lib/server/db";
import { adminPost } from "@/lib/server/blog";
import { BlogPost } from "@/models/Blog";
import { Alert, PageHeader } from "@/components/portal/ui";
import { BlogEditor } from "@/components/portal/BlogEditor";

export const metadata = { title: "Edit Post" };

export default async function EditPostPage({ params, searchParams }: PageProps<"/admin/blog/[id]">) {
  const user = await requireRole("admin");
  const post = await adminPost((await params).id);
  if (!post) notFound();
  await connectDb();
  const categories = (await BlogPost.distinct("category")) as string[];
  return (
    <>
      <PageHeader title="Edit Post" text={post.title} />
      {(await searchParams).saved ? (
        <div className="mb-4">
          <Alert tone="brand">{post.status === "published" ? "Published. The post is live on the website." : "Saved as draft (not visible on the website)."}</Alert>
        </div>
      ) : null}
      <BlogEditor post={post} categories={categories} author={user.name} />
    </>
  );
}
