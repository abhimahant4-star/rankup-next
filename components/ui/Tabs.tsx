"use client";

import { useId, useState, type ReactNode } from "react";

/** Accessible tabs. Every panel is rendered into the HTML (inactive ones use `hidden`) so all content is indexable. */
export function Tabs({ tabs }: { tabs: { name: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div>
      <div role="tablist" aria-label="Curriculum" className="mb-6 flex flex-wrap justify-center gap-2 sm:mb-8">
        {tabs.map((t, i) => (
          <button
            key={t.name}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full border px-4 text-sm sm:px-5 font-semibold transition-colors ${
              active === i ? "border-brand bg-brand text-brand-ink" : "border-line-strong text-text hover:border-brand hover:text-brand"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.name} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={active !== i}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
