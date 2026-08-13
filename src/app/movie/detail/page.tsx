"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MovieActions } from "@/components/MovieActions";
import { PosterImage } from "@/components/PosterImage";
import { getApiKey, tmdbImage } from "@/lib/tmdb";

type TmdbMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: { name: string }[];
  credits?: { crew: { job: string; name: string }[] };
};

function DetailContent() {
  const searchParams = useSearchParams();
  const tmdbId = searchParams.get("tmdb");
  const [movie, setMovie] = useState<TmdbMovie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!tmdbId) {
      setError("No movie specified");
      setLoading(false);
      return;
    }

    const key = getApiKey();
    if (!key) {
      setError("TMDB API key not configured");
      setLoading(false);
      return;
    }

    fetch(
      `https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${key}&append_to_response=credits`
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Not found"))))
      .then(setMovie)
      .catch(() => setError("Could not load this film from TMDB"))
      .finally(() => setLoading(false));
  }, [tmdbId]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-16 rounded-lg shimmer" />
        <p className="font-inter text-body-md text-on-surface-variant">Loading from TMDB...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
        <span className="material-symbols-outlined text-5xl text-outline mb-4">cloud_off</span>
        <p className="font-inter text-body-lg text-on-surface-variant mb-6">{error}</p>
        <Link href="/discover/" className="text-primary hover:underline font-inter">
          Back to Discover
        </Link>
      </div>
    );
  }

  const director =
    movie.credits?.crew?.find((c) => c.job === "Director")?.name || "—";
  const year = movie.release_date ? parseInt(movie.release_date.slice(0, 4), 10) : 0;
  const genres = movie.genres.map((g) => (g.name === "Science Fiction" ? "Sci-Fi" : g.name));
  const rating = Math.round(movie.vote_average * 10) / 10;
  const match = Math.min(99, Math.round(rating * 10));
  const backdrop = tmdbImage(movie.backdrop_path, "original");
  const poster = tmdbImage(movie.poster_path);

  return (
    <main className="w-full animate-fade-in">
      <section className="relative w-full min-h-[55vh] flex items-end">
        {backdrop && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${backdrop}')` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="relative z-10 px-4 md:px-content-margin py-12 md:py-section-gap w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-stack-lg items-end">
          {poster && (
            <PosterImage
              src={poster}
              alt={movie.title}
              title={movie.title}
              className="w-40 md:w-64 rounded-xl shadow-2xl border border-white/10 hidden sm:block object-cover"
            />
          )}
          <div className="flex-1">
            <span className="font-inter text-metadata uppercase text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/30 inline-block mb-3">
              Live from TMDB
            </span>
            <h1 className="font-sora text-hero-title-mobile md:text-headline-lg text-on-surface mb-4">
              {movie.title}
            </h1>
            <div className="flex flex-wrap gap-4 font-inter text-body-md text-on-surface-variant mb-6">
              <span className="flex items-center gap-1 text-tertiary font-bold">
                <span className="material-symbols-outlined text-[18px]">star</span>
                {rating}
              </span>
              <span>{year}</span>
              <span>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "—"}</span>
              <span>{genres.join(" • ")}</span>
              <span className="text-primary">{match}% match</span>
            </div>
            <p className="font-inter text-body-lg text-on-surface max-w-2xl mb-4 leading-relaxed">
              {movie.overview}
            </p>
            <p className="font-inter text-body-md text-on-surface-variant mb-6">
              Directed by <span className="text-on-surface">{director}</span>
            </p>
            <MovieActions movieId={`tmdb-${movie.id}`} movieTitle={movie.title} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default function TmdbDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center text-on-surface-variant font-inter">Loading...</div>
      }
    >
      <DetailContent />
    </Suspense>
  );
}
