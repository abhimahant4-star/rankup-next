import Image from "next/image";
import Link from "next/link";
import { Bell, Check, Info, MapPin } from "lucide-react";
import { notifyLink } from "@/lib/comingSoon";
import { PHOTO_ALT } from "@/lib/photos";
import type { Branch } from "@/lib/site";
import { Badge, Button, Section } from "@/components/ui/primitives";

/** Small pulsing label used wherever an unopened branch is listed. */
export function SoonTag({ className = "" }: { className?: string }) {
  return <span className={`inline-flex shrink-0 items-center rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-brand-ink ${className}`}>Opening soon</span>;
}

/** One-line pill at the top of the homepage hero. */
export function ComingSoonPill({ branch }: { branch: Branch }) {
  return (
    <Link
      href={branch.hub}
      className="group mx-auto mb-6 flex w-fit max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-accent/60 bg-accent/10 py-1.5 pl-1.5 pr-3 text-xs sm:gap-3 sm:pr-4 sm:text-sm font-semibold transition-colors hover:bg-accent/20"
    >
      <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-brand-ink sm:px-3">Coming soon</span>
      <span>Our new {branch.city} branch</span>
      <span className="text-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/** Homepage announcement for a branch that is about to open. */
export function ComingSoonSpotlight({ branch }: { branch: Branch }) {
  const points = ["10 career courses", "2 days free demo classes", "Grand opening offer", "Placement assistance"];
  return (
    <Section id={`${branch.key}-coming-soon`} className="!pb-8 !pt-8 sm:!pt-10">
      <div className="grid overflow-hidden rounded-3xl border border-accent/50 bg-gradient-to-br from-accent/15 via-[#070c05] to-brand/10 shadow-[0_40px_120px_-50px_rgba(182,245,0,0.55)] lg:grid-cols-[1fr_1.1fr]" data-reveal>
        <div className="order-2 p-6 sm:p-10 lg:order-1 lg:p-12">
          <Badge className="border-accent/50 bg-accent/10 text-accent">
            <MapPin className="size-3.5" aria-hidden="true" /> New branch
          </Badge>
          <h2 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl">
            {branch.city} Branch <span className="block text-accent">Opening Soon</span>
          </h2>
          <p className="mt-5 max-w-md text-muted">The same practical, project-based training from Rank Up Digitaly, closer to home. Be the first to know when admissions start.</p>
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm">
                <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={notifyLink(branch.city)} className="whitespace-nowrap !px-4 sm:!px-6">
              <Bell className="size-4" aria-hidden="true" /> Notify Me on WhatsApp
            </Button>
            <Button href={branch.hub} variant="ghost">
              See Courses
            </Button>
          </div>
        </div>
        <div className="relative order-1 aspect-[16/9] lg:order-2 lg:aspect-auto">
          <Image src={`/photos/art-${branch.key}.webp`} alt={PHOTO_ALT["art-kharar"]} width={1200} height={675} className="size-full object-cover" />
        </div>
      </div>
    </Section>
  );
}

/** Notice on the branch's own pages, so nobody travels to a branch that is not open. */
export function ComingSoonNotice({ city }: { city: string }) {
  return (
    <p className="mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
      <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
      <span>Our {city} branch is not open yet. Until it opens, you can study at our Mohali centre or join live online batches.</span>
    </p>
  );
}
