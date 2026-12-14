import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRANCHES, SITE, waLink } from "@/lib/site";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { Badge, Container, IconBox, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";

// The old navbar linked to /contact-us.html, which never existed. This page fills that gap.
export const metadata: Metadata = pageMetadata(
  {
    title: "Contact Us | Rank Up Digitaly — Mohali, Chandigarh, Patiala & Kharar",
    description:
      "Contact Rank Up Digitaly for web development, digital marketing and IT training in Mohali, Chandigarh, Patiala and Kharar. Call +91 62846-86544, WhatsApp us or book a free demo class.",
  },
  "/contact-us",
);

const INFO = [
  { icon: Phone, title: "Call Us", lines: [SITE.phone], href: SITE.phoneHref },
  { icon: Mail, title: "Email Us", lines: [SITE.email], href: `mailto:${SITE.email}` },
  { icon: MapPin, title: "Visit Us", lines: ["SCO 78, near Sohana Gurudwara", "Mohali-Chandigarh"] },
  { icon: Clock, title: "Working Hours", lines: ["Mon - Sat: 9:00 AM - 8:00 PM", "Sunday: 10:00 AM - 4:00 PM"] },
];

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact-us" },
  ];
  return (
    <>
      <section className="pb-6 pt-36 sm:pt-44">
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

      <Section className="!pt-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="grid content-start gap-4" data-stagger>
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
                    {c.lines.map((l) => (
                      <p key={l} className="text-sm text-muted">
                        {l}
                      </p>
                    ))}
                  </div>
                </>
              );
              return c.href ? (
                <a key={c.title} href={c.href} className="card card-hover flex gap-4 p-5">
                  {body}
                </a>
              ) : (
                <div key={c.title} className="card flex gap-4 p-5">
                  {body}
                </div>
              );
            })}
            <a href={waLink("Hi Rank Up Digitaly, I'd like to book a free demo class.")} target="_blank" rel="noopener noreferrer" className="card card-hover flex items-center gap-4 border-[#25d366]/40 p-5">
              <span className="grid size-12 place-items-center rounded-xl bg-[#25d366] text-white">
                <MessageCircle className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold">Chat on WhatsApp</span>
                <span className="text-sm text-muted">Fastest way to reach our course advisors</span>
              </span>
            </a>
            {BRANCHES.map((b) => (
              <Link key={b.key} href={b.hub} className="card card-hover flex items-center gap-4 border-accent/40 p-5">
                <IconBox>
                  <MapPin className="size-5" aria-hidden="true" />
                </IconBox>
                <span>
                  <span className="block font-semibold text-accent">{b.city} Branch</span>
                  <span className="text-sm text-muted">{b.comingSoon ? "Opening soon. See the courses and get notified" : "Admissions open. See courses, timings and directions"}</span>
                </span>
              </Link>
            ))}
          </div>
          <div data-reveal>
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
            className="h-[380px] w-full border-0 grayscale-[0.4] invert-[0.9] hue-rotate-180"
          />
        </div>
      </Section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
