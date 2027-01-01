import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/favorites", label: "Favorites" },
];

type PublicHeaderProps = {
  active?: "home" | "recipes" | "favorites";
};

export default function PublicHeader({ active = "home" }: PublicHeaderProps) {
  return (
    <header className="print:hidden sticky top-0 z-50 border-b border-orange-100/80 bg-white/90 shadow-[0_4px_24px_rgba(124,45,18,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:min-h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Recipe CMS home">
          <Image src="/logo.png" alt="Recipe CMS" width={44} height={44} className="h-10 w-10 rounded-xl object-cover shadow-sm sm:h-11 sm:w-11" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 font-semibold transition hover:text-orange-600 ${active === link.href.slice(1) || (active === "home" && link.href === "/") ? "text-orange-600" : "text-gray-600"}`}
              aria-current={active === link.href.slice(1) || (active === "home" && link.href === "/") ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#categories" className="font-semibold text-gray-600 transition hover:text-orange-600">Categories</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/login"
            className="hidden rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 md:inline-flex"
          >
            Admin Login
          </Link>

          <details className="recipe-origin-menu relative md:hidden">
            <summary className="recipe-magnetic flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm">
              <span className="sr-only">Open menu</span>
              <span aria-hidden="true" className="text-lg leading-none">☰</span>
            </summary>

            <nav aria-label="Mobile navigation" className="absolute right-0 top-12 z-[60] w-56 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active === link.href.slice(1) || (active === "home" && link.href === "/") ? "page" : undefined}
                  className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/#categories" className="block rounded-xl px-4 py-3 font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-600">Categories</Link>
              <Link href="/admin/login" className="mt-1 block rounded-xl bg-orange-600 px-4 py-3 font-bold text-white hover:bg-orange-700">Admin Login</Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
