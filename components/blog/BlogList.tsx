"use client";

import { useState } from "react";
import type { PostCard as Post } from "@/lib/server/blog";
import { PostCard } from "./PostCard";

/** Post grid with category filter chips (filtered in the browser so the page stays static). */
export function BlogList({ posts }: { posts: Post[] }) {
  const cats = [...new Set(posts.map((p) => p.category))];
  const [cat, setCat] = useState("");
  const shown = cat ? posts.filter((p) => p.category === cat) : posts;
  return (
    <>
      {cats.length > 1 ? (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["", ...cats].map((c) => (
            <button
              key={c || "all"}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className="min-h-11 rounded-full border border-line-strong px-4 text-sm font-semibold transition-colors hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-brand-ink"
            >
              {c || "All posts"}
            </button>
          ))}
        </div>
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <PostCard key={p.id} post={p} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
