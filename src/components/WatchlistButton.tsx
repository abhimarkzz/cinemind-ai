"use client";

import { useWatchlist } from "@/lib/watchlist";
import { useToast } from "@/lib/toast";

type Props = {
  movieId: string;
  movieTitle: string;
  variant?: "icon" | "full";
  className?: string;
};

export function WatchlistButton({
  movieId,
  movieTitle,
  variant = "icon",
  className = "",
}: Props) {
  const { has, toggle } = useWatchlist();
  const { show } = useToast();
  const inList = has(movieId);

  function handleClick() {
    toggle(movieId);
    show(
      inList ? `Removed "${movieTitle}" from watchlist` : `Added "${movieTitle}" to watchlist`,
      inList ? "bookmark_remove" : "bookmark_added"
    );
  }

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`glass-panel bg-surface/30 text-on-surface font-inter px-6 py-3 rounded-full hover:bg-surface/50 transition-colors flex items-center gap-2 ${className}`}
      >
        <span className="material-symbols-outlined">
          {inList ? "bookmark" : "bookmark_add"}
        </span>
        {inList ? "In Watchlist" : "Add to Watchlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={inList ? "Remove from watchlist" : "Add to watchlist"}
      className={`glass-panel bg-surface/30 text-on-surface p-3 rounded-full hover:bg-surface/50 transition-colors ${
        inList ? "text-primary border border-primary/30" : ""
      } ${className}`}
    >
      <span className="material-symbols-outlined">{inList ? "bookmark" : "add"}</span>
    </button>
  );
}
