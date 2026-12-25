"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "@/components/ui/SmartLink";
import { useRouter } from "next/navigation";
import {
  Bold,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  PencilLine,
  Quote,
  Save,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { api, fieldErrors } from "./api";
import { Alert, btn, Field, inputCls, Panel } from "./ui";
import { readingMinutes, renderMarkdown, slugify } from "@/lib/markdown";
import type { PostFull } from "@/lib/server/blog";

/** Resizes an image to at most 1600 px wide and returns a WebP (or JPEG) data URL. */
async function resize(file: File, max = 1600) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / bmp.width);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  let dataUrl = c.toDataURL("image/webp", 0.82);
  if (!dataUrl.startsWith("data:image/webp")) dataUrl = c.toDataURL("image/jpeg", 0.85);
  return { dataUrl, width: c.width, height: c.height };
}

async function upload(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  const img = await resize(file);
  return api<{ id: string; url: string }>("/api/admin/blog/images", "POST", { ...img, name: file.name.slice(0, 120) });
}

type Form = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover: string;
  coverAlt: string;
  category: string;
  tags: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
};

const counter = (n: number, ok: [number, number]) => (n === 0 ? "text-muted" : n >= ok[0] && n <= ok[1] ? "text-brand" : "text-amber-300");

/** Blog post editor: Markdown with a toolbar and live preview, cover image, category, tags and SEO fields. */
export function BlogEditor({ post, categories, author }: { post?: PostFull; categories: string[]; author: string }) {
  const router = useRouter();
  const [f, setF] = useState<Form>({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    cover: post?.cover ?? "",
    coverAlt: post?.coverAlt ?? "",
    category: post?.category ?? "",
    tags: post?.tags.join(", ") ?? "",
    author: post?.author ?? "Rank Up Digitaly Team",
    seoTitle: post?.seoTitle ?? "",
    seoDescription: post?.seoDescription ?? "",
    publishedAt: post?.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }) : "",
  });
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState<"" | "draft" | "published" | "delete" | "cover" | "image">("");
  const [dirty, setDirty] = useState(false);
  const status = post?.status ?? "draft";
  const area = useRef<HTMLTextAreaElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((s) => ({ ...s, [k]: v, ...(k === "title" && !slugTouched ? { slug: slugify(String(v)) } : {}) }));
    setDirty(true);
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => (void _drop, rest));
  };

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const preview = useMemo(() => (tab === "preview" ? renderMarkdown(f.content).html : ""), [tab, f.content]);
  const words = f.content.trim() ? f.content.trim().split(/\s+/).length : 0;
  const seoTitle = f.seoTitle || f.title;
  const seoDesc = f.seoDescription || f.excerpt;

  /** Wraps the selection (or inserts a sample) in the textarea. */
  function format(before: string, after = "", sample = "text", line = false) {
    const el = area.current!;
    const { selectionStart: a, selectionEnd: b, value } = el;
    const sel = value.slice(a, b) || sample;
    let insert: string;
    if (line) {
      const start = value.lastIndexOf("\n", a - 1) + 1;
      const block = value.slice(start, b || a) || sample;
      const lines = block.split("\n").map((l, i) => before.replace("1.", `${i + 1}.`) + l.replace(/^(#{1,4} |> |- |\d+\. )/, ""));
      insert = lines.join("\n");
      const next = value.slice(0, start) + insert + value.slice(b || a);
      set("content", next);
      requestAnimationFrame(() => el.setSelectionRange(start, start + insert.length));
    } else {
      insert = before + sel + after;
      set("content", value.slice(0, a) + insert + value.slice(b));
      requestAnimationFrame(() => el.setSelectionRange(a + before.length, a + before.length + sel.length));
    }
    el.focus();
  }

  function insertAtCursor(text: string) {
    const el = area.current!;
    const a = el.selectionStart;
    set("content", el.value.slice(0, a) + text + el.value.slice(el.selectionEnd));
    requestAnimationFrame(() => el.setSelectionRange(a + text.length, a + text.length));
  }

  async function onCover(file?: File) {
    if (!file) return;
    setBusy("cover");
    try {
      const r = await upload(file);
      set("cover", r.id);
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally {
      setBusy("");
    }
  }

  async function onImage(file?: File) {
    if (!file) return;
    setTab("write");
    setBusy("image");
    try {
      const r = await upload(file);
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      insertAtCursor(`\n\n![${alt}](${r.url})\n\n`);
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    } finally {
      setBusy("");
    }
  }

  async function save(next: "draft" | "published") {
    setBusy(next);
    setMsg(null);
    setErrors({});
    const body = {
      ...f,
      tags: f.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      status: next,
    };
    try {
      const r = post
        ? await api<{ post: PostFull }>(`/api/admin/blog/${post.id}`, "PATCH", body)
        : await api<{ post: PostFull }>("/api/admin/blog", "POST", body);
      setDirty(false);
      setMsg({ ok: true, text: next === "published" ? "Published. The post is live on the website." : "Saved as draft (not visible on the website)." });
      if (!post) router.replace(`/admin/blog/${r.post.id}?saved=1`);
      router.refresh();
    } catch (e) {
      const fe = fieldErrors(e);
      setErrors(fe);
      setMsg({ ok: false, text: Object.keys(fe).length > 1 ? "Please fix the fields marked in red." : (e as Error).message });
    } finally {
      setBusy("");
    }
  }

  async function remove() {
    if (!post || !confirm(`Delete "${post.title}"? It will disappear from the website. This cannot be undone.`)) return;
    setBusy("delete");
    try {
      await api(`/api/admin/blog/${post.id}`, "DELETE");
      setDirty(false);
      router.push("/admin/blog");
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
      setBusy("");
    }
  }

  const tool = "grid size-9 place-items-center rounded-lg text-muted hover:bg-white/5 hover:text-text";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="grid content-start gap-6">
        {msg ? <Alert tone={msg.ok ? "brand" : "red"}>{msg.text}</Alert> : null}
        <Panel>
          <div className="grid gap-4">
            <Field label="Title *" error={errors.title}>
              <input value={f.title} onChange={(e) => set("title", e.target.value)} className={`${inputCls} text-lg font-semibold`} placeholder="e.g. 10 Digital Marketing Skills That Get You Hired in 2027" />
            </Field>
            <Field label="URL" error={errors.slug} hint="Short, lowercase, with dashes. Changing it after publishing breaks old links.">
              <div className="flex items-center rounded-xl border border-line bg-black/40 focus-within:border-brand">
                <span className="pl-3.5 text-sm text-muted">/blog/</span>
                <input
                  value={f.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", slugify(e.target.value) + (e.target.value.endsWith("-") ? "-" : ""));
                  }}
                  className="w-full bg-transparent px-1 py-2.5 text-sm focus:outline-none"
                />
              </div>
            </Field>
            <Field label="Short summary *" error={errors.excerpt} hint={`${f.excerpt.length}/300 · Shown on the blog page and in Google when no SEO description is set.`}>
              <textarea value={f.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} maxLength={300} className={inputCls} />
            </Field>
          </div>
        </Panel>

        <Panel>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex rounded-xl border border-line p-1" role="tablist">
              {(["write", "preview"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-muted aria-selected:bg-brand aria-selected:text-brand-ink"
                >
                  {t === "write" ? <PencilLine className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                  {t === "write" ? "Write" : "Preview"}
                </button>
              ))}
            </div>
            <span className="text-xs text-muted">
              {words} words · {readingMinutes(f.content)} min read
            </span>
          </div>

          {tab === "write" ? (
            <>
              <div className="mb-2 flex flex-wrap gap-0.5 rounded-xl border border-line bg-black/30 p-1" role="toolbar" aria-label="Formatting">
                <button type="button" className={tool} title="Heading" aria-label="Heading" onClick={() => format("## ", "", "Heading", true)}><Heading2 className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Sub-heading" aria-label="Sub-heading" onClick={() => format("### ", "", "Sub-heading", true)}><Heading3 className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Bold" aria-label="Bold" onClick={() => format("**", "**", "bold text")}><Bold className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Italic" aria-label="Italic" onClick={() => format("_", "_", "italic text")}><Italic className="size-4" aria-hidden="true" /></button>
                <button
                  type="button"
                  className={tool}
                  title="Link"
                  aria-label="Link"
                  onClick={() => {
                    const url = prompt("Link address (e.g. https://… or /courses/…)", "/");
                    if (url) format("[", `](${url})`, "link text");
                  }}
                >
                  <Link2 className="size-4" aria-hidden="true" />
                </button>
                <button type="button" className={tool} title="Bullet list" aria-label="Bullet list" onClick={() => format("- ", "", "List item", true)}><List className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Numbered list" aria-label="Numbered list" onClick={() => format("1. ", "", "List item", true)}><ListOrdered className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Quote" aria-label="Quote" onClick={() => format("> ", "", "Quote", true)}><Quote className="size-4" aria-hidden="true" /></button>
                <button type="button" className={tool} title="Insert image" aria-label="Insert image" onClick={() => imageInput.current?.click()} disabled={busy === "image"}>
                  {busy === "image" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <ImagePlus className="size-4" aria-hidden="true" />}
                </button>
                <input ref={imageInput} type="file" accept="image/*" className="sr-only" aria-label="Insert image" onChange={(e) => { onImage(e.target.files?.[0]); e.target.value = ""; }} />
              </div>
              <textarea
                ref={area}
                value={f.content}
                onChange={(e) => set("content", e.target.value)}
                rows={22}
                aria-label="Article content"
                aria-invalid={Boolean(errors.content)}
                className={`${inputCls} min-h-[420px] font-mono text-[13px] leading-relaxed`}
                placeholder={"Start writing…\n\n## A heading\n\nA paragraph with **bold** text and a [link](/courses/best-digital-marketing-course-in-chandigarh).\n\n- A list item\n- Another item"}
              />
              {errors.content ? <p className="mt-1 text-xs text-red-400">{errors.content}</p> : null}
              <p className="mt-2 text-xs text-muted">Tip: link to your course pages inside the article. It helps those pages rank on Google too.</p>
            </>
          ) : (
            <article className="blog-prose min-h-[420px] rounded-xl border border-line bg-black/30 p-5" dangerouslySetInnerHTML={{ __html: preview || "<p>Nothing to preview yet.</p>" }} />
          )}
        </Panel>
      </div>

      <div className="grid content-start gap-6">
        <Panel title="Publish">
          <p className="mb-4 text-sm text-muted">
            Status: <strong className={status === "published" ? "text-brand" : "text-amber-300"}>{status === "published" ? "Published" : "Draft"}</strong>
            {post?.status === "published" ? (
              <>
                {" · "}
                <Link href={`/blog/${post.slug}`} target="_blank" className="text-brand hover:underline">View live</Link>
              </>
            ) : null}
          </p>
          <Field label="Publish date" error={errors.publishedAt} hint="Leave empty for today. A future date schedules the post.">
            <input type="date" value={f.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} className={inputCls} />
          </Field>
          <div className="mt-4 grid gap-2">
            <button type="button" className={btn.primary} disabled={Boolean(busy)} onClick={() => save("published")}>
              {busy === "published" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
              {status === "published" ? "Update post" : "Publish"}
            </button>
            <button type="button" className={btn.secondary} disabled={Boolean(busy)} onClick={() => save("draft")}>
              {busy === "draft" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
              {status === "published" ? "Unpublish (move to draft)" : "Save draft"}
            </button>
            {post ? (
              <button type="button" className={btn.danger} disabled={Boolean(busy)} onClick={remove}>
                <Trash2 className="size-4" aria-hidden="true" /> Delete post
              </button>
            ) : null}
          </div>
          {dirty ? <p className="mt-3 text-xs text-amber-300">You have unsaved changes.</p> : null}
        </Panel>

        <Panel title="Cover image">
          {f.cover ? (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element -- uploaded image route */}
              <img src={`/api/blog-image/${f.cover}`} alt="" className="aspect-[16/9] w-full rounded-xl border border-line object-cover" />
              <button type="button" onClick={() => set("cover", "")} aria-label="Remove cover image" className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-black/70 hover:text-red-400">
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => coverInput.current?.click()} disabled={busy === "cover"} className="grid aspect-[16/9] w-full place-items-center rounded-xl border border-dashed border-line-strong text-sm text-muted hover:border-brand hover:text-brand">
              <span className="flex flex-col items-center gap-2">
                {busy === "cover" ? <Loader2 className="size-6 animate-spin" aria-hidden="true" /> : <Upload className="size-6" aria-hidden="true" />}
                {busy === "cover" ? "Uploading…" : "Upload cover (1200×630 is ideal)"}
              </span>
            </button>
          )}
          <input ref={coverInput} type="file" accept="image/*" className="sr-only" aria-label="Cover image" onChange={(e) => { onCover(e.target.files?.[0]); e.target.value = ""; }} />
          <Field label="Image description (alt text)" error={errors.coverAlt} className="mt-3">
            <input value={f.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} className={inputCls} placeholder="e.g. Students in a digital marketing class" />
          </Field>
        </Panel>

        <Panel title="Details">
          <div className="grid gap-4">
            <Field label="Category *" error={errors.category}>
              <input value={f.category} onChange={(e) => set("category", e.target.value)} list="blog-categories" className={inputCls} placeholder="e.g. Digital Marketing" />
              <datalist id="blog-categories">
                {[...new Set([...categories, "Digital Marketing", "Web Development", "Career Guide", "AI", "Graphic Design", "Institute News"])].map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Tags" error={errors.tags} hint="Comma separated, e.g. SEO, Google Ads, Mohali">
              <input value={f.tags} onChange={(e) => set("tags", e.target.value)} className={inputCls} />
            </Field>
            <Field label="Author *" error={errors.author}>
              <input value={f.author} onChange={(e) => set("author", e.target.value)} list="blog-authors" className={inputCls} />
              <datalist id="blog-authors">
                <option value="Rank Up Digitaly Team" />
                <option value={author} />
              </datalist>
            </Field>
          </div>
        </Panel>

        <Panel title="Google (SEO)">
          <div className="grid gap-4">
            <Field label="SEO title" error={errors.seoTitle} hint="Optional. Uses the post title when empty.">
              <input value={f.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} maxLength={70} className={inputCls} />
              <span className={`text-right text-xs ${counter(seoTitle.length, [30, 60])}`}>{seoTitle.length}/60</span>
            </Field>
            <Field label="SEO description" error={errors.seoDescription} hint="Optional. Uses the summary when empty.">
              <textarea value={f.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} maxLength={170} rows={3} className={inputCls} />
              <span className={`text-right text-xs ${counter(seoDesc.length, [120, 160])}`}>{seoDesc.length}/160</span>
            </Field>
            <div className="rounded-xl bg-white p-3 text-left" aria-label="Google search preview">
              <p className="truncate text-xs text-[#202124]">rankupdigitaly.com › blog › {f.slug || "your-post"}</p>
              <p className="truncate text-[17px] leading-snug text-[#1a0dab]">{seoTitle || "Post title"} | Rank Up Digitaly</p>
              <p className="line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{seoDesc || "Your summary appears here."}</p>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
