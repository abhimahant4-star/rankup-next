import type { Metadata } from "next";
import { getBranch } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { BranchHub, cityBranch, type HubCopy } from "@/components/pages/BranchHub";

export const metadata: Metadata = pageMetadata(
  {
    title: "Patiala Branch | Digital Marketing, AI, Web & Computer Courses in Patiala - Rank Up Digitaly",
    description:
      "Rank Up Digitaly is now in Patiala. Join practical Digital Marketing, SEO, AI, React, MEAN Stack, Web Designing, UI/UX, Graphic Designing and Computer courses with 2 days free demo classes and placement assistance.",
    keywords:
      "courses in Patiala, computer institute in Patiala, digital marketing course in Patiala, IT training institute Patiala, web designing course Patiala, AI course Patiala, Rank Up Digitaly Patiala",
  },
  getBranch("patiala").hub,
  { other: { "geo.region": "IN-PB", "geo.placename": "Patiala" } },
);

const copy: HubCopy = {
  intro: "Practical, job-ready training in Digital Marketing, SEO, AI, Web Development, Design and Computers — taught by working professionals, now in Patiala. Classroom, live online and hybrid batches.",
  areasText: "Students join our Patiala branch from every part of the city and nearby towns, and from across India through live online batches.",
  faq: [
    {
      q: "Can I attend a free demo class?",
      a: "Yes. You can attend two days of free demo classes at our Patiala branch before you enrol.",
    },
    {
      q: "Will I get a job after completing the course?",
      a: "You get 100% placement assistance, including resume and LinkedIn building, mock interviews and 5 interview drives with our hiring partners.",
    },
    {
      q: "Are online batches available?",
      a: "Yes. Along with classroom batches at the Patiala branch we run live online and hybrid batches, plus morning, afternoon, evening and weekend timings.",
    },
    {
      q: "Is there a group discount?",
      a: "Yes. Join with three or more friends and save more with our group discount. Easy fee instalments are also available.",
    },
  ],
};

export default function PatialaBranchPage() {
  return <BranchHub branch={cityBranch(getBranch("patiala"))} copy={copy} />;
}
