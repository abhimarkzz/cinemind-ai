"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/discover", label: "Discover" },
  { href: "/copilot", label: "AI Copilot" },
  { href: "/dashboard", label: "Watchlist" },
];

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/$/, "");
}

export function Navbar() {
  const pathname = normalizePath(usePathname());
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 flex justify-between items-center w-full px-4 md:px-content-margin h-16 md:h-20 transition-all duration-300 border-b ${
        scrolled
          ? "bg-surface/95 backdrop-blur-xl shadow-[0_0_40px_rgba(208,188,255,0.12)] border-white/10"
          : "bg-surface/60 backdrop-blur-md border-transparent"
      }`}
    >
      <div className="flex items-center gap-stack-lg">
        <Link
          href="/"
          className="font-sora text-xl md:text-headline-md font-bold text-primary tracking-tighter flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[28px] hidden sm:block">movie_filter</span>
          CineMind AI
        </Link>
        <div className="hidden md:flex gap-stack-md ml-4">
          {links.map(({ href, label }) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname.startsWith(normalizePath(href));
            return (
              <Link
                key={href}
                href={href}
                className={`font-inter text-body-md transition-all duration-300 hover:bg-white/5 px-2 py-1 rounded-lg ${
                  active
                    ? "text-primary bg-primary/10"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-stack-md">
        <Link
          href="/copilot"
          className="hidden sm:flex items-center gap-1.5 glass-panel bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20 hover:bg-primary/20 transition-colors font-inter text-body-md"
        >
          <span className="material-symbols-outlined text-[18px]">psychology</span>
          Ask AI
        </Link>
        <Link
          href="/dashboard"
          className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-primary/30 hover:border-primary/60 transition-colors"
        >
          <img
            alt="User profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAToBYAhkGHQNDvzLRZ5d29PckyTgu5AVM42e997i4jF76Hlgn_lanRFRQTxIuBQVOvGX5qWoWRYcgid67cfOtyj5QQSGhyto8UONIxUlHD_xybTJsArpO2deq_hNgooZWudVb6oMdeB7fliG6KF0m-UyUnkPX4RMzuU1I33TbY2iPreb0HxRrLb336Y6tcziLSfjaV4s1pYuMfUZ-IVZPmh-1OiNCmmI_OApPrqgWKmHOKPppR_btC4Q"
          />
        </Link>
      </div>
    </nav>
  );
}
