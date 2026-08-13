"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/discover", label: "Discover" },
  { href: "/copilot", label: "AI Copilot" },
  { href: "/dashboard", label: "Watchlist" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-surface/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_0_40px_rgba(208,188,255,0.1)] flex justify-between items-center w-full px-content-margin h-20">
      <div className="flex items-center gap-stack-lg">
        <Link
          href="/"
          className="font-sora text-headline-md font-bold text-primary tracking-tighter"
        >
          CineMind AI
        </Link>
        <div className="hidden md:flex gap-stack-md ml-8">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`font-inter text-body-md transition-all duration-300 hover:bg-white/5 px-1 pb-1 ${
                  active
                    ? "text-primary border-b-2 border-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-stack-md">
        <button
          type="button"
          aria-label="Notifications"
          className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 p-2 rounded-full"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button
          type="button"
          aria-label="Toggle theme"
          className="text-on-surface-variant hover:text-on-surface transition-colors hover:bg-white/5 p-2 rounded-full"
        >
          <span className="material-symbols-outlined">contrast</span>
        </button>
        <Link
          href="/dashboard"
          className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant hover:opacity-90 transition-opacity"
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
