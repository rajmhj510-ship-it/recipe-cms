import type { Metadata } from "next";
import Link from "next/link";
import { isMemberAuthConfigured, isMemberSignupEnabled } from "@/lib/auth/signup";
import AuthForm from "../components/AuthForm";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
  if (!isMemberAuthConfigured() || !isMemberSignupEnabled()) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-orange-50/50 px-4 py-12">
        <section className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 text-center shadow-sm sm:p-9">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Member accounts</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">Registration is not open yet</h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            New member registration is temporarily unavailable. Existing members can still sign in.
          </p>
          <Link href="/auth/sign-in" className="mt-7 inline-flex rounded-xl bg-gray-950 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">
            Member sign in
          </Link>
        </section>
      </main>
    );
  }

  return <AuthForm mode="sign-up" />;
}
