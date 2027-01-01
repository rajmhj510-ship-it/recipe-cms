"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home", key: "home" },
  { href: "/recipes", label: "Recipes", key: "recipes" },
  { href: "/favorites", label: "Favorites", key: "favorites" },
] as const;

type ActivePage = "home" | "recipes" | "favorites";

export default function PublicNavigation({ active }: { active: ActivePage }) {
  const navRef = useRef<HTMLElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const nav = navRef.current;
    const link = activeRef.current;
    if (!nav || !link) return;

    const measure = () => {
      const navBounds = nav.getBoundingClientRect();
      const linkBounds = link.getBoundingClientRect();
      setPill({
        left: linkBounds.left - navBounds.left,
        width: linkBounds.width,
        visible: true,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    observer.observe(link);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active]);

  return (
    <nav ref={navRef} className="relative hidden items-center gap-7 md:flex" aria-label="Primary navigation">
      <span
        aria-hidden="true"
        className="recipe-tab-pill"
        style={{
          width: pill.width,
          transform: `translateX(${pill.left}px)`,
          opacity: pill.visible ? 1 : 0,
        }}
      />
      {links.map((link) => {
        const selected = active === link.key;
        return (
          <Link
            key={link.href}
            ref={selected ? activeRef : undefined}
            href={link.href}
            aria-current={selected ? "page" : undefined}
            className={`recipe-tab relative z-[1] rounded-full px-3 py-2 font-semibold transition-colors ${selected ? "text-orange-700" : "text-gray-600 hover:text-orange-600"}`}
          >
            {link.label}
          </Link>
        );
      })}
      <Link href="/#categories" className="relative z-[1] rounded-full px-3 py-2 font-semibold text-gray-600 transition hover:text-orange-600">Categories</Link>
    </nav>
  );
}
