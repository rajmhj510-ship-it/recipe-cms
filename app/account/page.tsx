import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";
import SignOutButton from "@/app/auth/components/SignOutButton";

export const metadata: Metadata = { title: "Your account" };
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  let user: { name?: string | null; email?: string | null } | undefined;

  try {
    const { data: session } = await getAuth().getSession();
    user = session?.user;
  } catch {
    redirect("/auth/sign-in");
  }

  if (!user) redirect("/auth/sign-in");

  return (
    <main className="min-h-[70vh] bg-orange-50/40 px-4 py-12">
      <section className="mx-auto max-w-3xl rounded-3xl border border-orange-100 bg-white p-7 shadow-sm sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Member account</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-950">Hello, {user.name || "there"}!</h1>
        <p className="mt-3 text-gray-600">You are signed in to Recipe CMS.</p>
        <div className="mt-8 rounded-2xl bg-gray-50 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Email address</p>
          <p className="mt-1 break-all font-medium text-gray-900">{user.email}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/recipes" className="rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700">Browse recipes</Link>
          <SignOutButton />
        </div>
      </section>
    </main>
  );
}
