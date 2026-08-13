import Link from "next/link";
import { Hero } from "@/components/Hero";
import { MovieCard } from "@/components/MovieCard";
import { PosterImage } from "@/components/PosterImage";
import { SearchBar } from "@/components/SearchBar";
import { moods, movies } from "@/lib/movies";

export default function HomePage() {
  const featured = movies[0];
  const aiPicks = movies.filter((m) => m.match >= 85).slice(0, 5);
  const trending = movies.filter((m) => m.trending);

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

      <section className="px-4 md:px-content-margin -mt-6 relative z-30 flex justify-center w-full">
        <SearchBar />
      </section>

      <div className="px-4 md:px-content-margin py-12 md:py-section-gap flex flex-col gap-12 md:gap-section-gap max-w-7xl mx-auto">
        {/* Trending carousel */}
        <section className="animate-fade-in">
          <div className="flex justify-between items-end mb-stack-lg">
            <h2 className="font-sora text-headline-md text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary">local_fire_department</span>
              Trending Now
            </h2>
            <Link
              href="/discover/?tab=trending"
              className="font-inter text-body-md text-primary hover:underline"
            >
              See all
            </Link>
          </div>
          <div className="flex gap-gutter overflow-x-auto hide-scrollbar pb-2 -mx-1 px-1">
            {trending.map((movie) => (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                className="flex-shrink-0 w-36 md:w-44 group"
              >
                <div className="aspect-[2/3] rounded-xl overflow-hidden relative">
                  <PosterImage
                    src={movie.poster}
                    alt={movie.title}
                    title={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="font-inter text-body-md font-bold text-on-surface truncate">
                      {movie.title}
                    </p>
                    <p className="font-inter text-metadata uppercase text-primary">
                      {movie.match}% match
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* AI Picks */}
        <section>
          <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[32px]">auto_awesome</span>
            AI Picks For You
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-gutter">
            {aiPicks.slice(1).map((movie) => (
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
        </section>

        {/* Mood Discovery */}
        <section>
          <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">
            Mood Discovery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {moods.map((mood) => (
              <Link
                key={mood.label}
                href={`/discover/?q=${encodeURIComponent(mood.query)}`}
                className="glass-panel bg-surface-container/40 p-6 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-surface-container-high hover:border-primary/30 transition-all cursor-pointer group border border-white/5"
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {mood.emoji}
                </span>
                <span className="font-inter text-body-lg text-on-surface font-semibold text-center">
                  {mood.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="glass-panel bg-gradient-to-br from-primary/10 to-secondary/5 rounded-3xl p-8 md:p-12 text-center border border-primary/20">
          <span className="material-symbols-outlined text-primary text-5xl mb-4 ai-pulse">
            psychology
          </span>
          <h2 className="font-sora text-headline-md text-on-surface mb-3">
            Not sure what to watch?
          </h2>
          <p className="font-inter text-body-lg text-on-surface-variant mb-6 max-w-lg mx-auto">
            Let CineMind AI analyze your taste and find the perfect film for tonight.
          </p>
          <Link
            href="/copilot/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(109,59,215,0.3)]"
          >
            <span className="material-symbols-outlined">forum</span>
            Open AI Copilot
          </Link>
        </section>
      </div>
    </main>
  );
}
