import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Image from "next/image";
import Link from "@/components/ui/SmartLink";
import { currentUser } from "@/lib/server/auth";
import { isDbConfigured } from "@/lib/server/db";
import { DbMissing } from "@/components/portal/DbMissing";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Staff Login",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  await connection(); // always render per request (session cookie, database setting)
  if (!isDbConfigured()) return <DbMissing />;
  const user = await currentUser();
  const next = (await searchParams).next;
  // Only same-site paths into the portal, never an outside URL.
  const safeNext = typeof next === "string" && /^\/(admin|teacher)(\/[\w\-/]*)?$/.test(next) ? next : "";
  if (user) redirect(user.role === "admin" ? "/admin" : "/teacher");

  return (
    <div className="portal grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-8 block w-fit">
          <Image src="/images/rank-logo.webp" alt="Rank Up Digitaly home" width={144} height={64} className="h-14 w-auto" priority />
        </Link>
        <div className="rounded-2xl border border-line bg-surface/90 p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold">Staff Login</h1>
          <p className="mt-1 text-sm text-muted">Admins and teachers sign in here.</p>
          <LoginForm next={safeNext} />
        </div>
      </div>
    </div>
  );
}
