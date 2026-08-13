import Link from "next/link";
import { notFound } from "next/navigation";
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

  const related = movies.filter((m) => m.id !== id).slice(0, 3);

  return (
    <main className="w-full">
      <section className="relative w-full min-h-[60vh] flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${movie.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="relative z-10 px-content-margin py-section-gap w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-stack-lg items-end">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-48 md:w-64 rounded-xl shadow-2xl border border-white/10 hidden sm:block"
          />
          <div className="flex-1">
            <span className="font-inter text-metadata uppercase text-primary mb-2 block">
              {movie.match}% AI Match
            </span>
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
            <p className="font-inter text-body-lg text-on-surface max-w-2xl mb-6">
              {movie.synopsis}
            </p>
            <p className="font-inter text-body-md text-on-surface-variant mb-6">
              Directed by {movie.director}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <span className="material-symbols-outlined">play_arrow</span>
                Watch Trailer
              </button>
              <button
                type="button"
                className="glass-panel bg-surface/30 text-on-surface font-inter px-6 py-3 rounded-full hover:bg-surface/50 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined">bookmark_add</span>
                Add to Watchlist
              </button>
              <Link
                href="/copilot"
                className="glass-panel bg-primary-container/20 text-primary font-inter px-6 py-3 rounded-full border border-primary/30 hover:bg-primary-container/40 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined">forum</span>
                Ask AI
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-content-margin py-section-gap max-w-7xl mx-auto">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter">
          {related.map((m) => (
            <Link
              key={m.id}
              href={`/movie/${m.id}`}
              className="group glass-panel bg-surface-container/40 rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors"
            >
              <img
                src={m.poster}
                alt={m.title}
                className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-4">
                <h3 className="font-inter text-body-lg font-bold text-on-surface">{m.title}</h3>
                <p className="font-inter text-metadata uppercase text-on-surface-variant mt-1">
                  {m.genres.join(" • ")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
