import { readJson } from "@/lib/content";
import { Rich, Section } from "@/components/ui/primitives";
import { EnquiryForm } from "@/components/ui/EnquiryForm";

type HomeContact = {
  contact: { title: string; text: string; stats: { value: string; label: string }[]; fields: string[]; submit: string };
};

/** "READY TO RANK UP?" business enquiry block (home page + service pages on the old site). */
export function LaunchContact({ context }: { context: string }) {
  const { contact } = readJson<HomeContact>("home.json");
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-3xl border border-line-strong p-6 sm:p-12">
        <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div data-reveal>
            <Rich as="h2" html={contact.title} className="font-display text-4xl font-bold uppercase sm:text-6xl" />
            <p className="mt-5 max-w-md text-lg text-muted">{contact.text}</p>
            <ul className="mt-8 grid grid-cols-3 gap-3">
              {contact.stats.map((s) => (
                <li key={s.label} className="rounded-2xl border border-line bg-black/40 p-4">
                  <span className="block font-display text-2xl font-bold text-brand sm:text-3xl" data-count={s.value}>
                    {s.value}
                  </span>
                  <span className="text-xs text-muted">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <EnquiryForm
              context={context}
              fields={[
                { name: "name", label: contact.fields[0], required: true },
                { name: "email", label: contact.fields[1], type: "email", required: true },
                { name: "business", label: contact.fields[2] },
                { name: "goal", label: contact.fields[3], type: "textarea" },
              ]}
              submit={contact.submit}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
