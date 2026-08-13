import Link from "next/link";
import { notFound } from "next/navigation";
import { MovieActions } from "@/components/MovieActions";
import { MovieCard } from "@/components/MovieCard";
import { PosterImage } from "@/components/PosterImage";
import { getMovie, movies } from "@/lib/movies";

export function generateStaticParams() {
  return movies.map((m) => ({ id: m.id }));
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movie = getMovie(id);
  if (!movie) notFound();

  const related = movies
    .filter((m) => m.id !== id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 4);

  return (
    <main className="w-full animate-fade-in">
      <section className="relative w-full min-h-[55vh] md:min-h-[65vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${movie.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="relative z-10 px-4 md:px-content-margin py-12 md:py-section-gap w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-stack-lg items-end">
          <PosterImage
            src={movie.poster}
            alt={movie.title}
            title={movie.title}
            className="w-40 md:w-64 rounded-xl shadow-2xl border border-white/10 hidden sm:block flex-shrink-0 object-cover"
          />
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="font-inter text-metadata uppercase text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/30">
                {movie.match}% AI Match
              </span>
              {movie.hiddenGem && (
                <span className="font-inter text-metadata uppercase text-tertiary bg-tertiary/10 px-3 py-1 rounded-full border border-tertiary/30 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">diamond</span>
                  Hidden Gem
                </span>
              )}
            </div>
            <h1 className="font-sora text-hero-title-mobile md:text-headline-lg text-on-surface mb-4">
              {movie.title}
            </h1>
            <div className="flex flex-wrap gap-4 font-inter text-body-md text-on-surface-variant mb-6">
              <span className="flex items-center gap-1 text-tertiary font-bold">
                <span className="material-symbols-outlined text-[18px]">star</span>
                {movie.rating}
              </span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
              <span>{movie.genres.join(" • ")}</span>
            </div>
            <p className="font-inter text-body-lg text-on-surface max-w-2xl mb-4 leading-relaxed">
              {movie.synopsis}
            </p>
            <p className="font-inter text-body-md text-on-surface-variant mb-6">
              Directed by <span className="text-on-surface">{movie.director}</span>
            </p>
            <MovieActions movieId={movie.id} movieTitle={movie.title} />
          </div>
        </div>
      </section>

      <section className="px-4 md:px-content-margin py-12 md:py-section-gap max-w-7xl mx-auto">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          {related.map((m) => (
            <MovieCard
              key={m.id}
              id={m.id}
              title={m.title}
              genres={m.genres}
              match={m.match}
              poster={m.poster}
              hiddenGem={m.hiddenGem}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
