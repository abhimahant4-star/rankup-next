import Link from "@/components/ui/SmartLink";
import { BRANCH_LINKS } from "@/lib/site";

/** "Mohali · Patiala · Kharar", each name linking to its branch page. Used in the top bar and the footer. */
export function BranchNames({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Our branches" className="-mx-1.5 flex items-center">
      {BRANCH_LINKS.map((b, i) => (
        <li key={b.href} className="flex items-center">
          {i ? <span aria-hidden="true">·</span> : null}
          <Link href={b.href} title={b.label} className={`flex items-center px-1.5 transition-colors hover:text-brand ${className}`}>
            {b.label.replace(" Branch", "")}
          </Link>
        </li>
      ))}
    </ul>
  );
}
