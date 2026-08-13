import Link from "next/link";

type HeroProps = {
  title: string;
  year: number;
  duration: string;
  rating: number;
  genres: string[];
  image: string;
  aiReason?: string;
  movieId: string;
};

export function Hero({
  title,
  year,
  duration,
  rating,
  genres,
  image,
  aiReason,
  movieId,
}: HeroProps) {
  return (
    <section className="relative w-full h-[716px] md:h-[819px] flex items-end pb-section-gap">
      <div
        className="absolute inset-0 bg-cover bg-center w-full h-full z-0"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
      <div className="relative z-20 px-content-margin w-full max-w-7xl mx-auto flex flex-col gap-stack-md">
        {aiReason && (
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="bg-primary/20 text-primary font-inter text-metadata uppercase px-3 py-1 rounded-full border border-primary/30 flex items-center gap-1 ai-pulse">
              <span className="material-symbols-outlined text-[14px]">psychology</span>
              AI Pick
            </span>
            <span className="font-inter text-body-md text-on-surface-variant">{aiReason}</span>
          </div>
        )}
        <h1 className="font-sora text-hero-title-mobile md:text-hero-title text-on-surface">
          {title}
        </h1>
        <div className="flex items-center gap-4 text-body-md text-on-surface-variant font-inter flex-wrap">
          <span className="flex items-center gap-1 text-tertiary font-bold">
            <span className="material-symbols-outlined text-[18px]">star</span>
            {rating}
          </span>
          <span>{year}</span>
          <span>{duration}</span>
          <span>{genres.join(", ")}</span>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <button
            type="button"
            className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
          >
            <span className="material-symbols-outlined">play_arrow</span>
            Watch Trailer
          </button>
          <Link
            href={`/movie/${movieId}`}
            className="glass-panel bg-surface/30 text-on-surface font-inter px-6 py-3 rounded-full hover:bg-surface/50 transition-colors flex items-center gap-2"
          >
            View Details
          </Link>
          <button
            type="button"
            aria-label="Add to watchlist"
            className="glass-panel bg-surface/30 text-on-surface p-3 rounded-full hover:bg-surface/50 transition-colors"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
          <Link
            href="/copilot"
            className="glass-panel bg-primary-container/20 text-primary p-3 rounded-full border border-primary/30 hover:bg-primary-container/40 transition-colors"
            aria-label="Discuss with AI"
          >
            <span className="material-symbols-outlined">forum</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
