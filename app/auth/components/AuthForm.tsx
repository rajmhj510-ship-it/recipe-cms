"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

type AuthFormProps = { mode: "sign-in" | "sign-up" };

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignUp = mode === "sign-up";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (isSignUp && !name.trim()) {
      setError("Please enter your name.");
      return;
    }
    setBusy(true);

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password });

      if (result.error) {
        setError(result.error.message || (isSignUp ? "Could not create your account." : "Email or password is incorrect."));
        setBusy(false);
        return;
      }

      router.replace("/account");
      router.refresh();
    } catch {
      setError("We could not complete your request. Please try again.");
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-orange-50/50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 shadow-sm sm:p-9">
        <Link href="/" className="text-sm font-semibold text-orange-700 hover:text-orange-800">← Back to recipes</Link>
        <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Recipe CMS account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">{isSignUp ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          {isSignUp ? "Create an account to get started with your recipe community." : "Sign in to access your member account."}
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          {isSignUp && (
            <div>
              <label htmlFor="member-name" className="mb-2 block text-sm font-semibold text-gray-700">Your name</label>
              <input id="member-name" autoComplete="name" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
            </div>
          )}
          <div>
            <label htmlFor="member-email" className="mb-2 block text-sm font-semibold text-gray-700">Email address</label>
            <input id="member-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
          </div>
          <div>
            <label htmlFor="member-password" className="mb-2 block text-sm font-semibold text-gray-700">Password</label>
            <input id="member-password" type="password" autoComplete={isSignUp ? "new-password" : "current-password"} minLength={isSignUp ? 8 : undefined} required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100" />
            {isSignUp && <p className="mt-1.5 text-xs text-gray-500">Use at least 8 characters.</p>}
            {!isSignUp && (
              <div className="mt-2 text-right">
                <Link href="/auth/forgot-password" className="text-sm font-semibold text-orange-700 hover:text-orange-800">
                  Forgot password?
                </Link>
              </div>
            )}
          </div>

          {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={busy} className="w-full rounded-xl bg-gray-950 px-5 py-3.5 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60">
            {busy ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {isSignUp ? "Already have an account?" : "New to Recipe CMS?"}{" "}
          <Link href={isSignUp ? "/auth/sign-in" : "/auth/sign-up"} className="font-semibold text-orange-700 hover:text-orange-800">
            {isSignUp ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </section>
    </main>
  );
}
