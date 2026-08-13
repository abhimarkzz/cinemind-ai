"use client";

import Link from "next/link";
import { MovieCard } from "@/components/MovieCard";
import { useWatchlist } from "@/lib/watchlist";
import { movies } from "@/lib/movies";

export default function DashboardPage() {
  const { watchlist, toggle, has } = useWatchlist();

  const watchlistMovies = movies.filter((m) => watchlist.includes(m.id));
  const watched = movies.filter((m) => !watchlist.includes(m.id));
  const avgMatch =
    watchlistMovies.length > 0
      ? Math.round(
          watchlistMovies.reduce((sum, m) => sum + m.match, 0) / watchlistMovies.length
        )
      : 0;

  return (
    <main className="w-full px-4 md:px-content-margin py-stack-lg max-w-7xl mx-auto animate-fade-in">
      <div className="glass-panel bg-surface-container/40 rounded-2xl p-6 md:p-8 mb-12 md:mb-section-gap border border-white/10">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-stack-lg">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_30px_rgba(208,188,255,0.2)]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAToBYAhkGHQNDvzLRZ5d29PckyTgu5AVM42e997i4jF76Hlgn_lanRFRQTxIuBQVOvGX5qWoWRYcgid67cfOtyj5QQSGhyto8UONIxUlHD_xybTJsArpO2deq_hNgooZWudVb6oMdeB7fliG6KF0m-UyUnkPX4RMzuU1I33TbY2iPreb0HxRrLb336Y6tcziLSfjaV4s1pYuMfUZ-IVZPmh-1OiNCmmI_OApPrqgWKmHOKPppR_btC4Q"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h1 className="font-sora text-headline-md text-on-surface mb-1">My Cinema</h1>
            <p className="font-inter text-body-md text-on-surface-variant mb-4">
              Cinema Personality:{" "}
              <span className="text-primary font-semibold">The Surrealist Architect</span>
            </p>
            <div className="flex flex-wrap gap-6 md:gap-10">
              <Stat label="Films Watched" value={String(movies.length - watchlist.length)} />
              <Stat label="Watchlist" value={String(watchlist.length)} />
              <Stat label="AI Match Avg" value={`${avgMatch}%`} />
            </div>
          </div>
        </div>
      </div>

      <section className="mb-section-gap">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">bookmark</span>
          Watchlist
          <span className="font-inter text-body-md text-on-surface-variant font-normal ml-1">
            ({watchlist.length})
          </span>
        </h2>
        {watchlistMovies.length === 0 ? (
          <div className="glass-panel bg-surface-container/30 rounded-2xl p-12 text-center border border-white/5">
            <span className="material-symbols-outlined text-5xl text-outline mb-4 block">
              bookmark_add
            </span>
            <p className="font-inter text-body-lg text-on-surface-variant mb-4">
              Your watchlist is empty.
            </p>
            <Link
              href="/discover/"
              className="inline-flex items-center gap-2 bg-primary/20 text-primary px-6 py-3 rounded-full border border-primary/30 font-inter"
            >
              Discover films
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {watchlistMovies.map((movie) => (
              <div key={movie.id} className="relative">
                <MovieCard
                  id={movie.id}
                  title={movie.title}
                  genres={movie.genres}
                  match={movie.match}
                  poster={movie.poster}
                />
                <button
                  type="button"
                  onClick={() => toggle(movie.id)}
                  className="absolute top-2 right-2 z-20 glass-panel bg-surface/80 p-2 rounded-full text-primary hover:bg-primary/20 transition-colors"
                  aria-label="Remove from watchlist"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">history</span>
          Browse Library
        </h2>
        <div className="flex flex-col gap-stack-md">
          {watched.map((movie) => (
            <div
              key={movie.id}
              className="glass-panel bg-surface-container/40 rounded-xl p-4 flex items-center gap-stack-md border border-white/5 hover:border-primary/20 transition-colors"
            >
              <Link href={`/movie/${movie.id}`}>
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-14 h-20 md:w-16 md:h-24 object-cover rounded-lg hover:scale-105 transition-transform"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/movie/${movie.id}`}
                  className="font-inter text-body-lg font-semibold text-on-surface hover:text-primary transition-colors"
                >
                  {movie.title}
                </Link>
                <p className="font-inter text-metadata uppercase text-on-surface-variant mt-1">
                  {movie.year} • {movie.genres.join(" • ")} • {movie.match}% match
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle(movie.id)}
                className={`glass-panel p-2.5 rounded-full transition-colors ${
                  has(movie.id)
                    ? "text-primary bg-primary/10"
                    : "text-on-surface-variant hover:text-primary hover:bg-primary/10"
                }`}
                aria-label={has(movie.id) ? "Remove from watchlist" : "Add to watchlist"}
              >
                <span className="material-symbols-outlined">
                  {has(movie.id) ? "bookmark" : "bookmark_add"}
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
    <div>
      <p className="font-sora text-headline-md text-primary">{value}</p>
      <p className="font-inter text-metadata uppercase text-on-surface-variant">{label}</p>
    </div>
  );
}
