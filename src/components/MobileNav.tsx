"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/discover", label: "Discover", icon: "explore" },
  { href: "/copilot", label: "Copilot", icon: "psychology" },
  { href: "/dashboard", label: "Watchlist", icon: "bookmark" },
];

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/$/, "");
}

export function MobileNav() {
  const pathname = normalizePath(usePathname());

  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 z-50 glass-panel bg-surface/80 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-[0_0_40px_rgba(208,188,255,0.15)] px-2 py-2">
      <div className="flex justify-around items-center">
        {links.map(({ href, label, icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname.startsWith(normalizePath(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all duration-200 ${
                active
                  ? "text-primary bg-primary/10"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${active ? "fill-1" : ""}`}
              >
                {icon}
              </span>
              <span className="font-inter text-[10px] font-semibold uppercase tracking-wide">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
