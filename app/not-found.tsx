import Link from "@/components/ui/SmartLink";
import type { Metadata } from "next";
import { BRANCHES, COURSES } from "@/lib/site";
import { Button, Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Rank Up Digitaly" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="pb-24 pt-44">
      <Container className="text-center">
        <p className="font-display text-8xl font-bold text-brand sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">This page has moved or doesn&apos;t exist</h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">Try one of our popular courses below, or head back to the homepage.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Go to Homepage</Button>
          {BRANCHES.map((b) => (
            <Button key={b.key} href={b.hub} variant="ghost">
              {`${b.city} Branch`}
            </Button>
          ))}
        </div>
        <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
          {COURSES.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="inline-block rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-brand hover:text-brand">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
