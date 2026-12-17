"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

type PasswordRecoveryFormProps = {
  mode: "request" | "reset";
  initialToken?: string;
  initialInvalidToken?: boolean;
};

const fieldClass =
  "w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export default function PasswordRecoveryForm({
  mode,
  initialToken = "",
  initialInvalidToken = false,
}: PasswordRecoveryFormProps) {
  const isReset = mode === "reset";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [token, setToken] = useState(initialToken);
  const [invalidToken] = useState(initialInvalidToken);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isReset) return;
    // The server page passes the one-time token as an initial prop. Remove it
    // from the address bar after hydration without triggering another render.
    window.history.replaceState(window.history.state, "", window.location.pathname);
  }, [isReset]);

  async function requestReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const result = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: new URL("/auth/reset-password", window.location.origin).toString(),
      });
      if (result.error) {
        setError("We could not send a reset email right now. Please try again later.");
      } else {
        setMessage("If an account exists for that email address, a password reset link has been sent. Check your inbox.");
      }
    } catch {
      setError("We could not send a reset email right now. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!token || invalidToken) {
      setError("This reset link is missing or expired. Request a new password reset link.");
      return;
    }
    if (password !== confirmation) {
      setError("The passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const result = await authClient.resetPassword({ newPassword: password, token });
      if (result.error) {
        setError("This reset link is invalid or expired. Request a new password reset link.");
      } else {
        setToken("");
        setPassword("");
        setConfirmation("");
        setMessage("Your password has been reset. You can now sign in with your new password.");
      }
    } catch {
      setError("We could not reset your password. Request a new link and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-orange-50/50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 shadow-sm sm:p-9">
        <Link href="/auth/sign-in" className="text-sm font-semibold text-orange-700 hover:text-orange-800">
          ← Back to sign in
        </Link>
        <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Member account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">
          {isReset ? "Choose a new password" : "Reset your password"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-gray-600">
          {isReset
            ? "Choose a new password for your Recipe CMS account."
            : "Enter your account email and we will send a password reset link if an account exists."}
        </p>

        {(!isReset || (token && !invalidToken && !message)) && (
          <form onSubmit={isReset ? resetPassword : requestReset} className="mt-8 space-y-5">
            {!isReset ? (
              <div>
                <label htmlFor="recovery-email" className="mb-2 block text-sm font-semibold text-gray-700">
                  Email address
                </label>
                <input
                  id="recovery-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={fieldClass}
                />
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="new-password" className="mb-2 block text-sm font-semibold text-gray-700">
                    New password
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={128}
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={fieldClass}
                  />
                  <p className="mt-1.5 text-xs text-gray-500">Use at least 8 characters.</p>
                </div>
                <div>
                  <label htmlFor="confirm-password" className="mb-2 block text-sm font-semibold text-gray-700">
                    Confirm new password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={128}
                    required
                    value={confirmation}
                    onChange={(event) => setConfirmation(event.target.value)}
                    className={fieldClass}
                  />
                </div>
              </>
            )}

            {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {message && !isReset && <p role="status" className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">{message}</p>}

            <button
              type="submit"
              disabled={busy || (isReset && Boolean(message))}
              className="w-full rounded-xl bg-gray-950 px-5 py-3.5 font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? "Please wait…" : isReset ? "Save new password" : "Send reset link"}
            </button>
          </form>
        )}

        {isReset && invalidToken && (
          <div className="mt-8 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
            This reset link is missing or expired. Request a new link to continue.
          </div>
        )}
        {error && isReset && invalidToken && (
          <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}
        {message && isReset && (
          <p role="status" className="mt-6 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">{message}</p>
        )}
        {(!isReset || invalidToken || message || error) && (
          <p className="mt-6 text-center text-sm text-gray-600">
            <Link href={isReset ? "/auth/forgot-password" : "/auth/sign-in"} className="font-semibold text-orange-700 hover:text-orange-800">
              {isReset ? "Request another reset link" : "Return to sign in"}
            </Link>
          </p>
        )}
      </section>
    </main>
  );
}
