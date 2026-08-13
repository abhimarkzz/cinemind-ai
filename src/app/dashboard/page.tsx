"use client";

import Link from "next/link";
import { useState } from "react";
import { movies } from "@/lib/movies";

export default function DashboardPage() {
  const [watchlist, setWatchlist] = useState<string[]>([
    "interstellar",
    "dune",
    "inception",
  ]);

  const watchlistMovies = movies.filter((m) => watchlist.includes(m.id));
  const watched = movies.filter((m) => !watchlist.includes(m.id));

  function toggleWatchlist(id: string) {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <main className="w-full px-content-margin py-stack-lg max-w-7xl mx-auto">
      <div className="glass-panel bg-surface-container/40 rounded-2xl p-8 mb-section-gap border border-white/10">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-stack-lg">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAToBYAhkGHQNDvzLRZ5d29PckyTgu5AVM42e997i4jF76Hlgn_lanRFRQTxIuBQVOvGX5qWoWRYcgid67cfOtyj5QQSGhyto8UONIxUlHD_xybTJsArpO2deq_hNgooZWudVb6oMdeB7fliG6KF0m-UyUnkPX4RMzuU1I33TbY2iPreb0HxRrLb336Y6tcziLSfjaV4s1pYuMfUZ-IVZPmh-1OiNCmmI_OApPrqgWKmHOKPppR_btC4Q"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h1 className="font-sora text-headline-md text-on-surface mb-1">My Cinema</h1>
            <p className="font-inter text-body-md text-on-surface-variant mb-3">
              Cinema Personality:{" "}
              <span className="text-primary font-semibold">The Surrealist Architect</span>
            </p>
            <div className="flex flex-wrap gap-4">
              <Stat label="Films Watched" value="47" />
              <Stat label="Watchlist" value={String(watchlist.length)} />
              <Stat label="AI Match Avg" value="91%" />
            </div>
          </div>
        </div>
      </div>

      <section className="mb-section-gap">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">bookmark</span>
          Watchlist
        </h2>
        {watchlistMovies.length === 0 ? (
          <p className="font-inter text-body-md text-on-surface-variant">
            Your watchlist is empty.{" "}
            <Link href="/discover" className="text-primary hover:underline">
              Discover films
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {watchlistMovies.map((movie) => (
              <WatchlistCard
                key={movie.id}
                movie={movie}
                onRemove={() => toggleWatchlist(movie.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">history</span>
          Recently Watched
        </h2>
        <div className="flex flex-col gap-stack-md">
          {watched.map((movie) => (
            <div
              key={movie.id}
              className="glass-panel bg-surface-container/40 rounded-xl p-4 flex items-center gap-stack-md border border-white/5 hover:border-primary/20 transition-colors"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-16 h-24 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <Link
                  href={`/movie/${movie.id}`}
                  className="font-inter text-body-lg font-semibold text-on-surface hover:text-primary transition-colors"
                >
                  {movie.title}
                </Link>
                <p className="font-inter text-metadata uppercase text-on-surface-variant">
                  {movie.year} • {movie.genres.join(" • ")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleWatchlist(movie.id)}
                className="glass-panel p-2 rounded-full text-primary hover:bg-primary/10 transition-colors"
                aria-label="Add to watchlist"
              >
                <span className="material-symbols-outlined">
                  {watchlist.includes(movie.id) ? "bookmark" : "bookmark_add"}
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="font-sora text-headline-md text-primary">{value}</p>
      <p className="font-inter text-metadata uppercase text-on-surface-variant">{label}</p>
    </div>
  );
}

function WatchlistCard({
  movie,
  onRemove,
}: {
  movie: (typeof movies)[0];
  onRemove: () => void;
}) {
  return (
    <div className="group relative aspect-[2/3] rounded-xl overflow-hidden">
      <Link href={`/movie/${movie.id}`}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <button
        type="button"
        onClick={onRemove}
        className="absolute top-2 right-2 glass-panel bg-surface/70 p-2 rounded-full text-primary hover:bg-primary/20 transition-colors"
        aria-label="Remove from watchlist"
      >
        <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background to-transparent">
        <p className="font-inter text-body-md font-bold text-on-surface truncate">
          {movie.title}
        </p>
      </div>
    </div>
  );
}
