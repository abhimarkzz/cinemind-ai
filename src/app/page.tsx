import { Hero } from "@/components/Hero";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import { moods, movies } from "@/lib/movies";

export default function HomePage() {
  const featured = movies[0];

  return (
    <main className="w-full">
      <Hero
        title={featured.title}
        year={featured.year}
        duration={featured.duration}
        rating={featured.rating}
        genres={featured.genres}
        image={featured.image}
        aiReason={featured.aiReason}
        movieId={featured.id}
      />

      <section className="px-content-margin -mt-8 relative z-30 flex justify-center w-full">
        <SearchBar />
      </section>

      <div className="px-content-margin py-section-gap flex flex-col gap-section-gap max-w-7xl mx-auto">
        <section>
          <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[32px]">
              auto_awesome
            </span>
            AI Picks For You
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-gutter">
            {movies.slice(1).map((movie, i) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                genres={movie.genres}
                match={movie.match}
                poster={movie.poster}
                className={i === 2 ? "hidden md:block" : ""}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">
            Mood Discovery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {moods.map((mood) => (
              <button
                key={mood.label}
                type="button"
                className="glass-panel bg-surface-container/40 p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer group border border-white/5 hover:border-primary/30"
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {mood.emoji}
                </span>
                <span className="font-inter text-body-lg text-on-surface font-semibold">
                  {mood.label}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
