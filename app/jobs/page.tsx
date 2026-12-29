import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, ClipboardList, FileText, PhoneCall, Send } from "lucide-react";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { PHOTO_ALT, type PhotoId } from "@/lib/photos";
import type { JOB_FIELDS } from "@/lib/jobs";
import { waLink } from "@/lib/site";
import { Badge, Button, Container, IconBox, Section } from "@/components/ui/primitives";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CardPhoto } from "@/components/ui/CardPhoto";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/JsonLd";
import { JobForm } from "@/components/jobs/JobForm";
import { PickLink } from "@/components/jobs/PickLink";

export const metadata: Metadata = pageMetadata(
  {
    title: "Jobs & Internships in Mohali, Chandigarh | Rank Up Digitaly",
    description:
      "Looking for a job or internship in Mohali, Chandigarh, Patiala or Kharar? Send your details and the Rank Up Digitaly team will contact you and help.",
  },
  "/jobs",
);

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Jobs", path: "/jobs" },
];

const WA = waLink("Hi Rank Up Digitaly, I need help finding a job or internship.");

const STEPS = [
  { icon: ClipboardList, title: "Fill the form", text: "Tell us who you are, what you have studied and the work you want." },
  { icon: PhoneCall, title: "We contact you", text: "Our team calls or messages you on WhatsApp to understand what suits you." },
  { icon: FileText, title: "Get prepared", text: "We guide you on your resume and on what to expect in an interview." },
  { icon: Send, title: "Apply", text: "We help you find suitable openings. You apply and meet the company." },
];

const CHOICES = [
  {
    title: "Internship",
    pick: "Internship",
    lead: "Learn by doing real work for a short time.",
    points: ["You are studying or have just finished a course", "You have little or no work experience", "You want practice before a full-time job"],
    cta: "I want an internship",
  },
  {
    title: "Job",
    pick: "Job",
    lead: "Regular work with a company.",
    points: ["You have finished your studies or course", "You can already use the main tools for the work", "You are ready to work regular hours"],
    cta: "I want a job",
  },
];

const FIELDS: { field: (typeof JOB_FIELDS)[number]; title: string; roles: string; photo: PhotoId }[] = [
  { field: "Digital Marketing", title: "Digital Marketing", roles: "Social media executive, ads executive", photo: "digital-marketing" },
  { field: "SEO", title: "SEO", roles: "SEO executive, content writer", photo: "seo" },
  { field: "Web Development", title: "Web Development", roles: "Frontend, React or full stack developer", photo: "web-development" },
  { field: "UI UX Design", title: "UI UX Design", roles: "UI designer, UX designer", photo: "ui-ux" },
  { field: "Graphic Designing", title: "Graphic Designing", roles: "Graphic designer, social media designer", photo: "graphic-design" },
  { field: "AI", title: "AI", roles: "AI tools and automation work", photo: "ai" },
  { field: "Programming (Python, Java, PHP, C++)", title: "Programming", roles: "Python, Java or PHP developer", photo: "source-code" },
  { field: "Computer Operator / Data Entry", title: "Computer Work", roles: "Computer operator, data entry, office assistant", photo: "computer" },
];

const READY = ["Your mobile number and email", "Your qualification or current course", "Names of tools or software you know", "Resume link, if you have one"];

const FAQ = [
  { q: "Where can you help me find a job or internship?", a: "Mainly in Mohali, Chandigarh, Patiala and Kharar. Write your city in the form, and tell us in the message if you can move or want to work from home." },
  { q: "Can freshers get IT jobs in Mohali and Chandigarh?", a: "Freshers can apply for beginner roles such as SEO executive, junior web developer, graphic designer or computer operator. An internship is a good first step if you have no work experience." },
  { q: "Who can fill this form?", a: "Anyone looking for a job or internship in digital marketing, web development, design or computer work. Freshers can apply too." },
  { q: "What happens after I send my details?", a: "Our team reads your details and contacts you by phone, WhatsApp or email to talk about your skills and suitable openings." },
  { q: "Do you guarantee a job?", a: "No. We help you find openings and prepare for them, but the company makes the final decision." },
  { q: "I do not have a resume. Can I still apply?", a: "Yes. The resume link is optional. Fill in the rest and we will guide you on making one." },
  { q: "I am still studying. Can I apply?", a: "Yes. Choose “Internship” in the form and write your current course as your qualification." },
];

const cta =
  "mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-sm font-semibold transition-colors hover:border-brand hover:text-brand";

export default function JobsPage() {
  return (
    <>
      <section className="pb-8 pt-28 sm:pt-44">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <Badge>Jobs and internships</Badge>
              <h1 className="mt-5 text-4xl font-bold sm:text-5xl xl:text-6xl">
                Find a <span className="text-gradient">job or internship</span> in Mohali and Chandigarh
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted">Fill one short form. Our team will contact you, understand what you want to do and help you find the right opening in Mohali, Chandigarh, Patiala or Kharar. Freshers can apply too.</p>
              <div className="btn-row mt-7 flex flex-wrap gap-3">
                <Button href="#apply">Fill the form</Button>
                <Button href={WA} variant="ghost">
                  <WhatsAppIcon className="size-4" /> Ask on WhatsApp
                </Button>
              </div>
            </div>
            <Image
              src="/photos/own-counselling.webp"
              alt={PHOTO_ALT["own-counselling"]}
              width={800}
              height={450}
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="aspect-[16/10] w-full rounded-3xl border border-line object-cover"
            />
          </div>
        </Container>
      </section>

      <Section className="!py-12 sm:!py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
        <ol className="mt-8 grid gap-x-6 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 pb-8 last:pb-0 sm:block sm:pb-0">
              {/* Line joining the steps: down the side on phones, across on desktop. */}
              {i < STEPS.length - 1 ? (
                <span className="absolute bottom-0 left-6 top-12 w-px bg-line-strong sm:hidden lg:bottom-auto lg:left-12 lg:right-[-1.5rem] lg:top-6 lg:block lg:h-px lg:w-auto" aria-hidden="true" />
              ) : null}
              <span className="relative flex size-12 shrink-0 rounded-xl bg-bg">
                <IconBox>
                  <s.icon className="size-5" aria-hidden="true" />
                </IconBox>
              </span>
              <div className="sm:mt-4">
                <h3 className="text-lg font-semibold">
                  {i + 1}. {s.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="!py-12 sm:!py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Job or internship: which one is for you?</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CHOICES.map((c) => (
            <div key={c.title} className="card flex flex-col items-start p-6 sm:p-8">
              <h3 className="text-2xl font-bold">{c.title}</h3>
              <p className="mt-1 text-muted">{c.lead}</p>
              <p className="mt-5 text-sm font-semibold">Choose this if:</p>
              <ul className="mt-3 grid gap-2.5 text-sm">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <PickLink pick={{ lookingFor: c.pick }} className={cta}>
                  {c.cta} <ArrowRight className="size-4" aria-hidden="true" />
                </PickLink>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!py-12 sm:!py-16">
        <h2 className="text-3xl font-bold sm:text-4xl">Choose the work you like</h2>
        <p className="mt-3 max-w-2xl text-muted">We help with IT, digital marketing, design and computer jobs. Tap one and we will select it in the form for you. The names under each are examples of roles, not open vacancies.</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {FIELDS.map((f) => (
            <li key={f.field}>
              <PickLink pick={{ field: f.field }} className="card card-hover group flex h-full flex-col overflow-hidden">
                <CardPhoto id={f.photo} />
                <span className="flex flex-1 flex-col p-4 sm:p-5">
                  <span className="font-semibold">{f.title}</span>
                  <span className="mt-1 text-sm text-muted">{f.roles}</span>
                </span>
              </PickLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="!py-12 sm:!py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-3xl font-bold">Keep these ready</h2>
            <ul className="mt-6 grid gap-3">
              {READY.map((r) => (
                <li key={r} className="flex gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-semibold">Need help with the form?</p>
              <p className="mt-1 text-sm text-muted">Message us and we will help you fill it in.</p>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
                <WhatsAppIcon className="size-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <div id="apply">
            <JobForm />
          </div>
        </div>
      </Section>

      <Section className="!pt-12">
        <h2 className="mb-8 text-center text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
        <div className="mx-auto max-w-3xl">
          <Faq items={FAQ} />
        </div>
      </Section>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={faqLd(FAQ)} />
    </>
  );
}
