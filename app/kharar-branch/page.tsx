import type { Metadata } from "next";
import { getBranch } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { BranchHub, type HubCopy } from "@/components/pages/BranchHub";

const branch = getBranch("kharar");

export const metadata: Metadata = pageMetadata(
  {
    title: "Kharar Branch | Computer, Digital Marketing, AI & Web Courses in Kharar - Rank Up Digitaly",
    description: `${branch.comingSoon ? "Rank Up Digitaly is opening soon in Kharar" : "Rank Up Digitaly has opened in Kharar"}. Choose from 10 practical courses in computers, digital marketing, SEO, AI, coding and design. 2 days free demo classes and placement assistance.`,
    keywords:
      "courses in Kharar, computer centre in Kharar, computer institute in Kharar, digital marketing course in Kharar, IT training institute Kharar, web designing course Kharar, AI course Kharar, Rank Up Digitaly Kharar",
  },
  branch.hub,
  { other: { "geo.region": "IN-PB", "geo.placename": "Kharar" } },
);

const copy: HubCopy = {
  intro: "Learn the skills employers ask for without travelling far. Our Kharar branch brings you 10 practical courses in computers, digital marketing, AI, coding and design, with small steps for beginners and real projects for job seekers.",
  areasText: "Our Kharar branch is convenient for learners from Kharar, Mohali and the surrounding towns, with live online batches for everyone else.",
  faq: [
    {
      q: "Which courses are available at the Kharar branch?",
      a: "You can join Digital Marketing, SEO, AI, React, MEAN Stack, Web Designing, UI UX Design, Graphic Designing, Computer Course and Computer Diploma at our Kharar branch.",
    },
    {
      q: "Can I visit the Kharar branch before I enrol?",
      a: branch.comingSoon
        ? "The Kharar branch is opening soon. Once it opens, you can meet the trainers and attend two days of free demo classes before you decide. Message us on WhatsApp to know the opening date."
        : "Yes. You can meet the trainers and attend two days of free demo classes before you decide.",
    },
    {
      q: "What are the batch timings in Kharar?",
      a: "Morning, afternoon, evening and weekend batches are planned, Monday to Saturday from 9:00 AM to 7:00 PM. Contact us for the timing of the next batch in your course.",
    },
    {
      q: "Will I get placement support at the Kharar branch?",
      a: "Yes. Placement assistance includes resume and LinkedIn building, mock interviews and interview drives with our hiring partners.",
    },
    {
      q: "I do not know which course to choose. Can you help?",
      a: "Yes. Career counselling is free. Tell us about your education, interest and goal, and we will suggest a suitable course.",
    },
  ],
};

export default function KhararBranchPage() {
  return <BranchHub branchKey="kharar" copy={copy} />;
}
