import type { Metadata } from "next";
import Link from "next/link";
import { isMemberAuthConfigured } from "@/lib/auth/signup";
import PasswordRecoveryForm from "../components/PasswordRecoveryForm";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type ResetPasswordPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : "";
  const invalidToken = Boolean(params.error) || !token;
  if (!isMemberAuthConfigured()) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-orange-50/50 px-4 py-12">
        <section className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 text-center shadow-sm sm:p-9">
          <h1 className="text-2xl font-bold text-gray-950">Password recovery is unavailable</h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">Member authentication is not configured for this deployment.</p>
          <Link href="/auth/sign-in" className="mt-7 inline-flex rounded-xl bg-gray-950 px-5 py-3 font-semibold text-white">Back to sign in</Link>
        </section>
      </main>
    );
  }

  return <PasswordRecoveryForm mode="reset" initialToken={token} initialInvalidToken={invalidToken} />;
}
