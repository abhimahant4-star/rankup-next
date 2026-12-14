// Wording for a branch that has not opened yet. Switched by `comingSoon` in lib/site.ts (BRANCHES):
// remove that flag on opening day and every page goes back to "Admissions Open" by itself.
import { waLink } from "./site";
import type { BranchPage } from "./types";

export const notifyLink = (city: string, course?: string) =>
  waLink(`Hi Rank Up Digitaly, please tell me when your ${city} branch opens.${course ? ` I am interested in the ${course}.` : ""}`);

/** Rewrites only the sentences that would say the branch is already open. Course facts are untouched. */
export function applyComingSoon(page: BranchPage, city: string): BranchPage {
  const hero = page.blocks.find((b) => b.type === "hero");
  const course = hero?.type === "hero" ? hero.title.replace(/^Best /, "") : undefined;
  const notify = { label: "Notify Me When It Opens", href: notifyLink(city, course) };
  const demoCta = /free demo class/i;

  const blocks = page.blocks.map((b) => {
    switch (b.type) {
      case "hero":
        return { ...b, badge: `${city} Branch Opening Soon`, ctas: b.ctas.map((c) => (demoCta.test(c.label) ? notify : c)) };
      case "timeline":
        return {
          ...b,
          items: b.items.map((i) => ({ ...i, text: i.text.replace(`Visit our ${city} branch, meet`, `Once our ${city} branch opens, visit us, meet`) })),
        };
      case "branch":
        return {
          ...b,
          title: `${city} Branch: Opening Soon`,
          rows: b.rows.map((r) =>
            r.title === "Address" ? { ...r, text: `${city}, Punjab. We will share the exact address before opening.` } : r.title === "Batch Timings" ? { ...r, title: "Planned Batch Timings" } : r,
          ),
          ctas: [notify, ...b.ctas.filter((c) => !/directions/i.test(c.label))],
        };
      case "faq":
        return {
          ...b,
          items: b.items.map((f) => {
            if (/free demo class/i.test(f.q))
              return { ...f, a: `Yes. Once our ${city} branch opens, you can attend two days of free demo classes before you enrol. Message us on WhatsApp and we will tell you the opening date.` };
            if (f.a.startsWith("Yes. We offer classroom training"))
              return { ...f, a: `Yes. You can join live online instructor-led classes. Classroom and hybrid batches start when our ${city} branch opens. All sessions are recorded for revision.` };
            return f;
          }),
        };
      case "ctaBand":
        return {
          ...b,
          text: `Our ${city} branch is opening soon. Message us on WhatsApp and we will let you know as soon as admissions start.`,
          ctas: b.ctas.map((c) => (demoCta.test(c.label) ? notify : c)),
        };
      case "contact":
        return { ...b, text: `Fill in the form and our team will call you with the ${city} opening date, batch timings, fees and the opening offer.`, submit: "Notify Me" };
      default:
        return b;
    }
  });

  // Keep the FAQ structured data identical to the visible answers.
  const faq = blocks.find((b) => b.type === "faq");
  const jsonLd = page.jsonLd.map((ld) => {
    const graph = ld["@graph"];
    if (!Array.isArray(graph) || faq?.type !== "faq") return ld;
    return {
      ...ld,
      "@graph": graph.map((n) =>
        n["@type"] === "FAQPage" ? { ...n, mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } : n,
      ),
    };
  });
  return { ...page, blocks, jsonLd };
}
