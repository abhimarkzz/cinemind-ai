"use client";

import Link from "next/link";
import { WatchlistButton } from "@/components/WatchlistButton";
import { useToast } from "@/lib/toast";

type Props = {
  movieId: string;
  movieTitle: string;
};

export function MovieActions({ movieId, movieTitle }: Props) {
  const { show } = useToast();

  return (
    <div className="flex flex-wrap gap-3 md:gap-4">
      <button
        type="button"
        onClick={() => show(`Playing trailer for "${movieTitle}"`, "play_circle")}
        className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-5 md:px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-[0_0_30px_rgba(109,59,215,0.25)]"
      >
        <span className="material-symbols-outlined">play_arrow</span>
        Watch Trailer
      </button>
      <WatchlistButton movieId={movieId} movieTitle={movieTitle} variant="full" />
      <Link
        href="/copilot/"
        className="glass-panel bg-primary-container/20 text-primary font-inter px-5 md:px-6 py-3 rounded-full border border-primary/30 hover:bg-primary-container/40 transition-colors flex items-center gap-2"
      >
        <span className="material-symbols-outlined">forum</span>
        Ask AI
      </Link>
    </div>
  );
}
