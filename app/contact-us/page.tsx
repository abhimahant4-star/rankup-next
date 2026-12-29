import type { Metadata } from "next";
import Link from "@/components/ui/SmartLink";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { BRANCH_LINKS, BRANCHES, SITE, waLink } from "@/lib/site";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { Badge, Container, IconBox, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/ui/Faq";

// The old navbar linked to /contact-us.html, which never existed. This page fills that gap.
export const metadata: Metadata = pageMetadata(
  {
    title: "Contact Us | Rank Up Digitaly — Mohali, Chandigarh, Patiala & Kharar",
    description:
      "Contact Rank Up Digitaly for web development, digital marketing and IT training in Mohali, Chandigarh, Patiala and Kharar. Call +91 62846-86544 or +91 96536-75538, WhatsApp us or book a free demo class.",
  },
  "/contact-us",
);

const INFO: { icon: typeof Phone; title: string; lines: string[]; href?: string; links?: string[] }[] = [
  { icon: Phone, title: "Call Us", lines: [SITE.phone, SITE.phone2], links: [SITE.phoneHref, SITE.phone2Href] },
  { icon: Mail, title: "Email Us", lines: [SITE.email], href: `mailto:${SITE.email}` },
  { icon: MapPin, title: "Visit Us", lines: ["SCO 78, near Sohana Gurudwara", "Mohali-Chandigarh"] },
  { icon: Clock, title: "Working Hours", lines: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sunday: Closed"] },
];

// Short, direct answers: they show in Google's results and are what AI assistants quote.
const FAQ = [
  { q: "Where is Rank Up Digitaly located?", a: "Our main institute is at SCO 78, near Sohana Gurudwara, Mohali, close to Chandigarh. We also have branches in Patiala and Kharar." },
  { q: "What are your timings?", a: "We are open Monday to Saturday from 9:00 AM to 8:00 PM. We are closed on Sunday." },
  { q: "How can I book a free demo class?", a: "Call +91 62846-86544 or +91 96536-75538, WhatsApp +91 62846-86544, or fill the form on this page. Every course comes with 2 days of free demo classes before you join." },
  { q: "Do you offer online classes?", a: "Yes. Most courses are available in live online batches as well as classroom batches in Mohali, Patiala and Kharar." },
  { q: "Do you build websites and run marketing for businesses?", a: "Yes. Along with training, Rank Up Digitaly builds business websites and runs SEO, Google Ads and social media marketing for companies." },
];

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact-us" },
  ];
  return (
    <>
      <section className="pb-2 pt-28 sm:pb-6 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <Badge>Get in touch</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold sm:text-6xl">
            Let&apos;s talk about your <span className="text-gradient">career or business</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Book a free demo class, ask about course fees and batch timings, or get a free consultation for your website and digital marketing.
          </p>
        </Container>
      </section>

      <Section className="!pt-6 sm:!pt-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="grid content-start gap-3 sm:gap-4" data-stagger>
            <div className="card group overflow-hidden">
              <CardPhoto id="own-office" className="border-0" />
            </div>
            {INFO.map((c) => {
              const body = (
                <>
                  <IconBox>
                    <c.icon className="size-5" aria-hidden="true" />
                  </IconBox>
                  <div>
                    <h2 className="font-semibold">{c.title}</h2>
                    {c.lines.map((l, i) =>
                      c.links?.[i] ? (
                        <a key={l} href={c.links[i]} className="flex min-h-11 items-center text-sm text-muted hover:text-brand">
                          {l}
                        </a>
                      ) : (
                        <p key={l} className="text-sm text-muted">
                          {l}
                        </p>
                      ),
                    )}
                  </div>
                </>
              );
              return c.href ? (
                <a key={c.title} href={c.href} className="card card-hover flex items-center gap-4 p-4 sm:p-5">
                  {body}
                </a>
              ) : (
                <div key={c.title} className="card flex items-center gap-4 p-4 sm:p-5">
                  {body}
                </div>
              );
            })}
            <a href={waLink("Hi Rank Up Digitaly, I'd like to book a free demo class.")} target="_blank" rel="noopener noreferrer" className="card card-hover flex items-center gap-4 border-[#25d366]/40 p-4 sm:p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#25d366] text-white">
                <WhatsAppIcon className="size-6" />
              </span>
              <span>
                <span className="block font-semibold">Chat on WhatsApp</span>
                <span className="text-sm text-muted">Fastest way to reach our course advisors</span>
              </span>
            </a>
            {BRANCH_LINKS.map((b) => (
              <Link key={b.href} href={b.href} className="card card-hover flex items-center gap-4 border-accent/40 p-4 sm:p-5">
                <IconBox>
                  <MapPin className="size-5" aria-hidden="true" />
                </IconBox>
                <span>
                  <span className="block font-semibold text-accent">{b.label}</span>
                  <span className="text-sm text-muted">Admissions open. See courses, timings and directions</span>
                </span>
              </Link>
            ))}
          </div>
          <div id="enquiry" className="max-lg:order-first" data-reveal>
            <EnquiryForm
              context="Contact page"
              title="Request a Free Callback"
              text="Fill the form and our team will contact you shortly"
              fields={[
                { name: "name", label: "Full Name", required: true },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
                { name: "email", label: "Email Address", type: "email" },
                { name: "message", label: "Your Query", type: "textarea" },
              ]}
              selects={[{ name: "branch", label: "Preferred Branch", options: ["Mohali / Chandigarh", ...BRANCHES.map((b) => b.city), "Live Online"] }]}
              submit="Request Free Callback"
              secure="Your information is 100% secure."
            />
          </div>
        </div>
        <div className="card mt-10 overflow-hidden p-0" data-reveal>
          <iframe
            src="https://www.google.com/maps?q=Rank+Up+Digitaly+Sohana+Mohali&output=embed"
            title="Map — Rank Up Digitaly, Mohali"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[300px] w-full sm:h-[380px] border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180"
          />
        </div>
      </Section>
      <Section className="!pt-4">
        <h2 className="mb-6 text-center text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
        <div className="mx-auto max-w-3xl">
          <Faq items={FAQ} />
        </div>
      </Section>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(FAQ)} />
    </>
  );
}
