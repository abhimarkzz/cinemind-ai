"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import type { DiscoverTab, Movie } from "@/lib/movies";
import { genres } from "@/lib/movies";

const tabs: { id: DiscoverTab; label: string; icon?: string }[] = [
  { id: "all", label: "All" },
  { id: "trending", label: "Trending" },
  { id: "ai-picks", label: "AI Picks", icon: "auto_awesome" },
  { id: "hidden-gems", label: "Hidden Gems", icon: "diamond" },
];

const sidebarFilters = [
  { icon: "movie", label: "Genre" },
  { icon: "calendar_today", label: "Year" },
  { icon: "star", label: "Rating" },
  { icon: "psychology", label: "Complexity" },
];

export function DiscoverClient({ movies }: { movies: Movie[] }) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() ?? "";
  const genreParam = searchParams.get("genre") ?? "All";
  const [activeTab, setActiveTab] = useState<DiscoverTab>("all");
  const [activeFilter, setActiveFilter] = useState("Genre");

  const filtered = useMemo(() => {
    let list = movies.filter((movie) => {
      const matchesGenre =
        genreParam === "All" ||
        movie.genres.some((g) => g.toLowerCase() === genreParam.toLowerCase());
      const matchesQuery =
        !query ||
        movie.title.toLowerCase().includes(query) ||
        movie.genres.some((g) => g.toLowerCase().includes(query)) ||
        movie.synopsis.toLowerCase().includes(query);
      return matchesGenre && matchesQuery;
    });

    if (activeTab === "trending") list = list.filter((m) => m.trending);
    if (activeTab === "ai-picks") list = list.filter((m) => m.match >= 85);
    if (activeTab === "hidden-gems") list = list.filter((m) => m.hiddenGem);

    return list.sort((a, b) => b.match - a.match);
  }, [movies, query, genreParam, activeTab]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="flex flex-1 relative min-h-screen">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-16 bottom-0 bg-surface-container/60 backdrop-blur-2xl border-r border-white/5 pt-stack-lg z-30">
        <div className="px-4 mb-6">
          <h2 className="font-sora text-headline-md text-primary">Filters</h2>
          <p className="font-inter text-metadata uppercase text-on-surface-variant mt-1">
            Refine by AI metrics
          </p>
        </div>
        <nav className="flex-1 flex flex-col gap-1 px-2">
          {sidebarFilters.map(({ icon, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveFilter(label)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-inter text-metadata uppercase transition-all ${
                activeFilter === label
                  ? "bg-primary-container/20 text-primary border-r-4 border-primary"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-variant/40"
              }`}
            >
              <span className="material-symbols-outlined">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="p-4">
          <button
            type="button"
            onClick={() => setActiveTab("ai-picks")}
            className="w-full bg-primary text-on-primary py-3 rounded-xl font-inter text-metadata uppercase hover:bg-primary-container transition-colors shadow-[0_0_15px_rgba(208,188,255,0.2)]"
          >
            Apply AI Logic
          </button>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 px-4 md:px-content-margin py-stack-lg max-w-7xl mx-auto lg:max-w-none lg:mx-0 lg:pr-content-margin">
        <div className="flex flex-col gap-stack-lg mb-stack-lg animate-fade-in">
          <div>
            <h1 className="font-sora text-headline-lg md:text-headline-lg text-on-surface mb-2">
              Discover{" "}
              {genreParam !== "All" && (
                <span className="text-primary font-light">{genreParam}</span>
              )}
            </h1>
            <p className="font-inter text-body-lg text-on-surface-variant">
              Explore AI-curated films tailored to your cinematic taste.
            </p>
          </div>
          <SearchBar placeholder="Describe a mood, scene, or film concept..." />
        </div>

        {/* Genre chips */}
        <div className="flex gap-2 flex-wrap mb-stack-lg">
          {genres.map((g) => {
            const href =
              g === "All" ? "/discover/" : `/discover/?genre=${encodeURIComponent(g)}`;
            const active = genreParam === g;
            return (
              <Link
                key={g}
                href={href}
                className={`px-4 py-2 rounded-full font-inter text-body-md border transition-all ${
                  active
                    ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_20px_rgba(208,188,255,0.15)]"
                    : "glass-panel bg-surface-container/40 text-on-surface-variant border-white/10 hover:border-primary/30 hover:text-on-surface"
                }`}
              >
                {g}
              </Link>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto hide-scrollbar mb-stack-lg border-b border-white/10 pb-4">
          {tabs.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1 pb-2 font-inter text-body-md whitespace-nowrap transition-colors border-b-2 ${
                activeTab === id
                  ? "text-primary border-primary"
                  : "text-on-surface-variant border-transparent hover:text-on-surface"
              }`}
            >
              {icon && (
                <span className="material-symbols-outlined text-[16px]">{icon}</span>
              )}
              {label}
            </button>
          ))}
        </div>

        {query && (
          <p className="font-inter text-body-md text-on-surface-variant mb-stack-lg">
            Results for &ldquo;{query}&rdquo; — {filtered.length} film
            {filtered.length !== 1 ? "s" : ""}
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-section-gap">
            <span className="material-symbols-outlined text-6xl text-outline mb-4 block">
              movie_filter
            </span>
            <p className="font-sora text-headline-md text-on-surface">No films found</p>
            <p className="font-inter text-body-md text-on-surface-variant mt-2 mb-6">
              Try a different search or browse all genres.
            </p>
            <Link
              href="/discover/"
              className="inline-flex items-center gap-2 bg-primary/20 text-primary px-6 py-3 rounded-full border border-primary/30 font-inter"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter">
            {featured && (
              <MovieCard
                id={featured.id}
                title={featured.title}
                genres={featured.genres}
                match={featured.match}
                poster={featured.poster}
                synopsis={featured.synopsis}
                featured
                className="col-span-2 row-span-2 hidden md:block"
              />
            )}
            {(featured ? rest : filtered).map((movie) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                genres={movie.genres}
                match={movie.match}
                poster={movie.poster}
                hiddenGem={movie.hiddenGem}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
