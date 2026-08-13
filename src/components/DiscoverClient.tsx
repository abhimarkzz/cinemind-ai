"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import { genres } from "@/lib/movies";

type Movie = {
  id: string;
  title: string;
  genres: string[];
  match?: number;
  poster: string;
  year: number;
};

export function DiscoverClient({ movies }: { movies: Movie[] }) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() ?? "";
  const genre = searchParams.get("genre") ?? "All";

  const filtered = useMemo(() => {
    return movies.filter((movie) => {
      const matchesGenre =
        genre === "All" || movie.genres.some((g) => g.toLowerCase() === genre.toLowerCase());
      const matchesQuery =
        !query ||
        movie.title.toLowerCase().includes(query) ||
        movie.genres.some((g) => g.toLowerCase().includes(query));
      return matchesGenre && matchesQuery;
    });
  }, [movies, query, genre]);

  return (
    <main className="w-full px-content-margin py-stack-lg max-w-7xl mx-auto">
      <div className="flex flex-col gap-stack-lg mb-section-gap">
        <div>
          <h1 className="font-sora text-headline-lg text-on-surface mb-2">Discover</h1>
          <p className="font-inter text-body-lg text-on-surface-variant">
            Explore AI-curated films tailored to your cinematic taste.
          </p>
        </div>
        <SearchBar placeholder="Search by title, genre, or mood..." />
      </div>

      <div className="flex gap-2 flex-wrap mb-stack-lg">
        {genres.map((g) => (
          <a
            key={g}
            href={g === "All" ? "/discover" : `/discover?genre=${encodeURIComponent(g)}`}
            className={`px-4 py-2 rounded-full font-inter text-body-md border transition-colors ${
              genre === g
                ? "bg-primary/20 text-primary border-primary/40"
                : "glass-panel bg-surface-container/40 text-on-surface-variant border-white/10 hover:border-primary/30"
            }`}
          >
            {g}
          </a>
        ))}
      </div>

      {query && (
        <p className="font-inter text-body-md text-on-surface-variant mb-stack-lg">
          Showing results for &ldquo;{query}&rdquo; — {filtered.length} film
          {filtered.length !== 1 ? "s" : ""}
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-gutter">
        {filtered.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            genres={movie.genres}
            match={movie.match}
            poster={movie.poster}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-section-gap">
          <span className="material-symbols-outlined text-6xl text-outline mb-4">movie_filter</span>
          <p className="font-sora text-headline-md text-on-surface">No films found</p>
          <p className="font-inter text-body-md text-on-surface-variant mt-2">
            Try a different search or browse all genres.
          </p>
        </div>
      )}
    </main>
  );
}
