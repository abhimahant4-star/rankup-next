import { requireRole } from "@/lib/server/auth";
import { connectDb } from "@/lib/server/db";
import { BlogPost } from "@/models/Blog";
import { PageHeader } from "@/components/portal/ui";
import { BlogEditor } from "@/components/portal/BlogEditor";

export const metadata = { title: "New Post" };

export default async function NewPostPage() {
  const user = await requireRole("admin");
  await connectDb();
  const categories = (await BlogPost.distinct("category")) as string[];
  return (
    <>
      <PageHeader title="New Post" text="Write in simple formatting: use the toolbar, then check the Preview tab." />
      <BlogEditor categories={categories} author={user.name} />
    </>
  );
}
