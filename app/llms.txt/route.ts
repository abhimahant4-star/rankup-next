import { BRANCHES, COURSES, LANGUAGES, MOHALI, SERVICES, SITE } from "@/lib/site";
import { abs, seoFor } from "@/lib/seo";

export const dynamic = "force-static";

// /llms.txt (llmstxt.org): a plain-text summary that AI assistants read to answer questions about the institute.
// Built from the same data as the pages, so it stays up to date.
const line = (href: string, label: string) => `- [${label}](${abs(href)}): ${seoFor(href)?.description ?? ""}`;

export function GET() {
  const text = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} (Your Growth Partner) is an IT training institute and digital marketing agency in Mohali, Punjab, India, with branches in Patiala and Kharar. It teaches practical, job-oriented courses with live projects, certificates, placement assistance and 2 free demo classes, and it builds websites and runs SEO and ad campaigns for businesses.`,
    "",
    "## Contact",
    `- Phone and WhatsApp: ${SITE.phone}`,
    `- Second phone number: ${SITE.phone2}`,
    `- Email: ${SITE.email}`,
    `- Main institute (Mohali branch, serving Chandigarh): ${SITE.address.street}, Mohali, Punjab 140308`,
    "- Hours: Monday to Saturday 9:00 AM to 8:00 PM, closed on Sunday",
    `- Contact page: ${abs("/contact-us")}`,
    "",
    "## Mohali branch: courses in Chandigarh and Mohali",
    line(MOHALI.hub, "Mohali branch overview"),
    ...COURSES.map((c) => line(c.href, c.label)),
    "",
    "## Programming languages",
    ...LANGUAGES.map((c) => line(c.href, c.label)),
    ...BRANCHES.flatMap((b) => ["", `## ${b.city} branch`, line(b.hub, `${b.city} branch overview`), ...b.courses.map((c) => line(c.href, `${c.label} in ${b.city}`))]),
    "",
    "## Services for businesses",
    ...SERVICES.map((c) => line(c.href, c.label)),
    "",
    "## About",
    line("/about", "About Rank Up Digitaly"),
    line("/gallery", "Gallery"),
    line("/jobs", "Jobs and internships: help for students and freshers"),
    line("/blog", "Blog: guides on digital marketing, SEO, web development and IT careers"),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
