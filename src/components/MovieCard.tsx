import Link from "next/link";

type MovieCardProps = {
  id: string;
  title: string;
  genres: string[];
  match?: number;
  poster: string;
  className?: string;
};

export function MovieCard({
  id,
  title,
  genres,
  match,
  poster,
  className = "",
}: MovieCardProps) {
  return (
    <Link
      href={`/movie/${id}`}
      className={`group relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer block ${className}`}
    >
      <img
        alt={`${title} poster`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        src={poster}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
      {match !== undefined && (
        <div className="absolute top-2 right-2 glass-panel bg-surface/50 rounded-full px-2 py-1 font-inter text-metadata uppercase text-primary border border-primary/30">
          {match}% Match
        </div>
      )}
      <div className="absolute bottom-0 left-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="font-inter text-body-lg font-bold text-on-surface">{title}</h3>
        <p className="font-inter text-metadata uppercase text-on-surface-variant mt-1">
          {genres.join(" • ")}
        </p>
      </div>
      <div className="absolute inset-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] rounded-xl group-hover:shadow-[inset_0_0_0_1px_rgba(208,188,255,0.3)] pointer-events-none transition-shadow" />
    </Link>
  );
}
