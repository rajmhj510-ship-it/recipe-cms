import Image from "next/image";
import Link from "next/link";
import SignOutButton from "@/app/auth/components/SignOutButton";
import { getAuth } from "@/lib/auth/server";
import { isMemberAuthConfigured } from "@/lib/auth/signup";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/favorites", label: "Favorites" },
];

type PublicHeaderProps = {
  active?: "home" | "recipes" | "favorites";
};

export default async function PublicHeader({ active = "home" }: PublicHeaderProps) {
  const memberAuthConfigured = isMemberAuthConfigured();
  let isSignedIn = false;

  if (memberAuthConfigured) {
    try {
      const { data: session } = await getAuth().getSession();
      isSignedIn = Boolean(session?.user);
    } catch {
      // Keep public navigation available when member auth is unavailable.
    }
  }

  return (
    <header className="print:hidden sticky top-0 z-50 border-b border-orange-100/80 bg-white/90 shadow-[0_4px_24px_rgba(124,45,18,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:min-h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Recipe CMS home">
          <Image src="/logo.png" alt="Recipe CMS" width={44} height={44} className="h-10 w-10 rounded-xl object-cover shadow-sm sm:h-11 sm:w-11" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 font-semibold transition hover:text-orange-600 ${active === (["home", "recipes", "favorites"] as const)[index] ? "text-orange-600" : "text-gray-600"}`}
              aria-current={active === (["home", "recipes", "favorites"] as const)[index] ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#categories" className="font-semibold text-gray-600 transition hover:text-orange-600">Categories</Link>
          <Link href="/#blog" className="font-semibold text-gray-600 transition hover:text-orange-600">Newsletter</Link>
        </nav>

        <div className="flex items-center gap-2">
          {isSignedIn ? (
            <>
              <Link href="/account" className="rounded-full border border-orange-200 px-3.5 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50 sm:px-4">
                My Account
              </Link>
              <div className="hidden sm:block"><SignOutButton /></div>
            </>
          ) : memberAuthConfigured ? (
            <Link href="/auth/sign-in" className="rounded-full border border-orange-200 px-3.5 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-50 sm:px-4">
              Sign in
            </Link>
          ) : null}
          <Link
            href="/admin"
            className="hidden rounded-full bg-gray-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg sm:inline-flex sm:px-5"
          >
            Admin
          </Link>

          <details className="relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm">
              <span className="sr-only">Open menu</span>
              <span aria-hidden="true" className="text-lg leading-none">☰</span>
            </summary>

            <nav aria-label="Mobile navigation" className="absolute right-0 top-12 z-[60] w-56 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">
              {links.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active === (["home", "recipes", "favorites"] as const)[index] ? "page" : undefined}
                  className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/#categories" className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600">Categories</Link>
              <Link href="/#blog" className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600">Newsletter</Link>
              {isSignedIn ? (
                <>
                  <Link href="/account" className="mt-1 block rounded-xl px-4 py-3 font-semibold text-orange-700 hover:bg-orange-50">My Account</Link>
                  <div className="px-4 py-3"><SignOutButton /></div>
                </>
              ) : memberAuthConfigured ? (
                <Link href="/auth/sign-in" className="mt-1 block rounded-xl px-4 py-3 font-semibold text-orange-700 hover:bg-orange-50">Member sign in</Link>
              ) : null}
              <Link href="/admin" className="mt-1 block rounded-xl bg-orange-600 px-4 py-3 font-semibold text-white hover:bg-orange-700">Admin</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
