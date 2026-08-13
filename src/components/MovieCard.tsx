import Link from "next/link";
import { WatchlistButton } from "@/components/WatchlistButton";
import { PosterImage } from "@/components/PosterImage";

type MovieCardProps = {
  id: string;
  title: string;
  genres: string[];
  match?: number;
  poster: string;
  synopsis?: string;
  hiddenGem?: boolean;
  className?: string;
  featured?: boolean;
  href?: string;
};

export function MovieCard({
  id,
  title,
  genres,
  match,
  poster,
  synopsis,
  hiddenGem,
  className = "",
  featured = false,
  href,
}: MovieCardProps) {
  const link = href ?? `/movie/${id}/`;

  if (featured) {
    return (
      <Link
        href={link}
        className={`group relative col-span-2 row-span-2 rounded-xl overflow-hidden glass-panel aspect-[4/5] md:aspect-auto md:min-h-[480px] hover:scale-[1.01] transition-transform duration-500 cursor-pointer block ${className}`}
      >
        <PosterImage
          alt={title}
          title={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          src={poster}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-primary/20 backdrop-blur-md border border-primary/30 text-primary px-3 py-1 rounded-full font-inter text-metadata uppercase flex items-center gap-1 ai-pulse">
            <span className="material-symbols-outlined text-[14px]">psychology</span>
            {match}% AI Match
          </span>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col gap-2">
          <h3 className="font-sora text-headline-md text-on-surface">{title}</h3>
          {synopsis && (
            <p className="font-inter text-body-md text-on-surface-variant line-clamp-2 max-w-lg">
              {synopsis}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            {genres.map((g) => (
              <span
                key={g}
                className="bg-white/10 px-2 py-1 rounded font-inter text-metadata uppercase"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div
      className={`group relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer ${className}`}
    >
      <Link href={link} className="block w-full h-full">
        <PosterImage
          alt={`${title} poster`}
          title={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={poster}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
        {hiddenGem ? (
          <div className="absolute top-2 left-2 glass-panel bg-tertiary/20 rounded-full px-2 py-1 font-inter text-metadata uppercase text-tertiary border border-tertiary/30 flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px]">diamond</span>
            Hidden Gem
          </div>
        ) : match !== undefined ? (
          <div className="absolute top-2 right-2 glass-panel bg-surface/50 rounded-full px-2 py-1 font-inter text-metadata uppercase text-primary border border-primary/30">
            {match}% Match
          </div>
        ) : null}
        <div className="absolute bottom-0 left-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 w-full">
          <h3 className="font-inter text-body-lg font-bold text-on-surface">{title}</h3>
          <p className="font-inter text-metadata uppercase text-on-surface-variant mt-1">
            {genres.join(" • ")}
          </p>
        </div>
        <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] rounded-xl group-hover:shadow-[inset_0_0_0_1px_rgba(208,188,255,0.3)] pointer-events-none transition-shadow" />
      </Link>
      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <WatchlistButton movieId={id} movieTitle={title} />
      </div>
    </div>
  );
}
