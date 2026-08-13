"use client";

import Link from "next/link";
import { WatchlistButton } from "@/components/WatchlistButton";
import { useToast } from "@/lib/toast";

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
  const { show } = useToast();

  return (
    <section className="relative w-full h-[70vh] md:h-[819px] flex items-end pb-12 md:pb-section-gap animate-fade-in">
      <div
        className="absolute inset-0 bg-cover bg-center w-full h-full z-0 scale-105"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent z-10" />
      <div className="relative z-20 px-4 md:px-content-margin w-full max-w-7xl mx-auto flex flex-col gap-stack-md">
        {aiReason && (
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="bg-primary/20 text-primary font-inter text-metadata uppercase px-3 py-1 rounded-full border border-primary/30 flex items-center gap-1 ai-pulse">
              <span className="material-symbols-outlined text-[14px]">psychology</span>
              AI Pick
            </span>
            <span className="font-inter text-body-md text-on-surface-variant">{aiReason}</span>
          </div>
        )}
        <h1 className="font-sora text-hero-title-mobile md:text-hero-title text-on-surface drop-shadow-lg">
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
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            type="button"
            onClick={() => show(`Playing trailer for "${title}"`, "play_circle")}
            className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-5 md:px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] shadow-[0_0_30px_rgba(109,59,215,0.3)]"
          >
            <span className="material-symbols-outlined">play_arrow</span>
            Watch Trailer
          </button>
          <Link
            href={`/movie/${movieId}`}
            className="glass-panel bg-surface/30 text-on-surface font-inter px-5 md:px-6 py-3 rounded-full hover:bg-surface/50 transition-colors flex items-center gap-2"
          >
            View Details
          </Link>
          <WatchlistButton movieId={movieId} movieTitle={title} />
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
