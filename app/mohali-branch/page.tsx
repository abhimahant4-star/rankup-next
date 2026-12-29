import type { Metadata } from "next";
import { MOHALI, SITE, waLink } from "@/lib/site";
import { pageMetadata, seoFor } from "@/lib/seo";
import { BranchHub, type HubBranch, type HubCopy } from "@/components/pages/BranchHub";

export const metadata: Metadata = pageMetadata(
  {
    title: "Computer & IT Institute in Mohali | Rank Up Digitaly",
    description: "All 17 practical courses at the Rank Up Digitaly main institute in Mohali.",
    keywords: "courses in Mohali, computer institute in Mohali, IT training institute Mohali, digital marketing course in Mohali, web development course Mohali, AI course Mohali, Rank Up Digitaly Mohali",
  },
  MOHALI.hub,
  { other: { "geo.region": "IN-PB", "geo.placename": "Mohali" } },
);

const branch: HubBranch = {
  ...MOHALI,
  badge: "Our main institute",
  stats: [
    [String(MOHALI.courses.length), "Practical Courses"],
    ["2 Days", "Free Demo"],
    ["5", "Interview Drives"],
    ["Mon - Sat", "9 AM to 8 PM"],
  ],
  coursesTitle: "IT and Computer <span>Courses in Mohali</span>",
  card: (link) => ({ title: `${link.label} in Mohali`, text: seoFor(link.href)?.description }),
  offers: ["Free 2-day demo classes", "Group discount with friends", "Free career counselling", "LED smart classrooms"],
  visit: {
    title: "Visit Our <span>Mohali Institute</span>",
    rows: [
      { title: "Address", text: `${SITE.address.street}, Mohali, Punjab ${MOHALI.postalCode}` },
      { title: "Call / WhatsApp", text: `<a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="${SITE.phone2Href}">${SITE.phone2}</a>` },
      { title: "Email", text: `<a href="mailto:${SITE.email}">${SITE.email}</a>` },
      { title: "Timings", text: "Monday to Saturday: 9:00 AM to 8:00 PM<br>Sunday: Closed" },
    ],
    ctas: [
      { label: "Get Directions", href: "https://www.google.com/maps/search/?api=1&query=Rank+Up+Digitaly+Sohana+Mohali" },
      { label: "Chat on WhatsApp", href: waLink("Hi Rank Up Digitaly, I want to visit the Mohali institute.") },
    ],
    map: "https://www.google.com/maps?q=Rank+Up+Digitaly+Sohana+Mohali&output=embed",
  },
};

const copy: HubCopy = {
  intro: "Rank Up Digitaly is a computer and IT training institute in Mohali, near Sohana Gurudwara and close to Chandigarh. Choose from 17 courses in digital marketing, AI, web development, design, computers and programming languages, all taught with practical work.",
  faq: [
    {
      q: "Where is your computer institute in Mohali?",
      a: "It is at SCO 78, near Sohana Gurudwara, Mohali, Punjab 140308, close to Chandigarh.",
    },
    {
      q: "Which IT and computer courses can I join in Mohali?",
      a: "Mohali has all our courses: full stack web development, digital marketing, SEO, AI, React, MEAN and MERN stack, web design, UI UX, graphic designing, computer courses, and PHP, SQL, Python, Java and C++.",
    },
    {
      q: "Can I attend a free demo class?",
      a: "Yes. You can attend two days of free demo classes at the Mohali institute before you join.",
    },
    {
      q: "What are the timings?",
      a: "The institute is open Monday to Saturday from 9:00 AM to 8:00 PM and closed on Sunday. Contact us for the next batch in your course.",
    },
  ],
};

export default function MohaliBranchPage() {
  return <BranchHub branch={branch} copy={copy} />;
}
