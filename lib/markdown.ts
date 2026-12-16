import { Marked, type Tokens } from "marked";

/** Markdown → safe HTML for blog posts. Runs on the server (pages) and in the admin preview. */

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90)
    .replace(/-+$/, "");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Only web, mail, phone and on-site links; nothing like javascript: */
function safeUrl(href: string) {
  const h = href.trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(h) ? h : null;
}

export type Heading = { id: string; text: string; depth: number };

export function renderMarkdown(md: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true, breaks: false });
  marked.use({
    renderer: {
      // Raw HTML in the text is shown as text, never run.
      html({ text }: Tokens.HTML | Tokens.Tag) {
        return esc(text);
      },
      heading({ tokens, depth }: Tokens.Heading) {
        const level = Math.min(Math.max(depth, 2), 4); // the post title is the page's only <h1>
        const inner = this.parser.parseInline(tokens);
        const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"');
        let id = slugify(text) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n + 1}`;
        if (level <= 3) headings.push({ id, text, depth: level });
        return `<h${level} id="${id}">${inner}</h${level}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const url = safeUrl(href);
        const inner = this.parser.parseInline(tokens);
        if (!url) return inner;
        const external = /^https?:\/\//i.test(url) && !/^https?:\/\/(www\.)?rankupdigitaly\.com/i.test(url);
        return `<a href="${esc(url)}"${title ? ` title="${esc(title)}"` : ""}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`;
      },
      image({ href, title, text }: Tokens.Image) {
        const url = safeUrl(href);
        if (!url || /^(mailto|tel):/i.test(url)) return esc(text);
        const img = `<img src="${esc(url)}" alt="${esc(text)}" loading="lazy" decoding="async">`;
        return title ? `<figure>${img}<figcaption>${esc(title)}</figcaption></figure>` : img;
      },
    },
  });
  const html = marked.parse(md ?? "", { async: false }) as string;
  return { html, headings };
}

/** Plain text of a Markdown document (for word counts and fallbacks). */
export const plainText = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const readingMinutes = (md: string) => Math.max(1, Math.round(plainText(md).split(" ").filter(Boolean).length / 200));
