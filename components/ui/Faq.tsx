import { Plus } from "lucide-react";
import { Rich } from "./primitives";

/** Native <details> accordion: works without JavaScript and every answer is in the HTML for search engines. */
export function Faq({ items, numbered = false }: { items: { q: string; a: string }[]; numbered?: boolean }) {
  return (
    <div className="grid gap-3" data-stagger>
      {items.map((f, i) => (
        <details key={f.q} className="card group px-5 py-1 open:border-line-strong" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex min-h-14 items-center gap-4 py-3 text-left font-semibold text-text">
            {numbered ? <span className="font-display text-sm text-brand">{String(i + 1).padStart(2, "0")}</span> : null}
            <span className="flex-1">{f.q}</span>
            <Plus className="faq-icon size-5 shrink-0 text-brand transition-transform duration-200" aria-hidden="true" />
          </summary>
          <Rich as="p" html={f.a} className="pb-5 text-muted" />
        </details>
      ))}
    </div>
  );
}
