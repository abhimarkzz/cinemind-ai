export type TmdbSearchResult = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
};

const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export function getApiKey() {
  return process.env.NEXT_PUBLIC_TMDB_API_KEY || process.env.TMDB_API_KEY || "";
}

export function tmdbImage(path: string | null, size: "w500" | "w780" | "original" = "w500") {
  if (!path) return "";
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

export function genresFromIds(ids: number[]) {
  return ids.map((id) => GENRE_MAP[id] || "Film").slice(0, 3);
}

export async function searchMovies(query: string): Promise<TmdbSearchResult[]> {
  const key = getApiKey();
  if (!key || !query.trim()) return [];

  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${encodeURIComponent(query)}&include_adult=false`
  );

  if (!res.ok) return [];
  const data = await res.json();
  return (data.results || []).filter((m: TmdbSearchResult) => m.poster_path);
}

export function tmdbToMovieCard(result: TmdbSearchResult) {
  const year = result.release_date ? parseInt(result.release_date.slice(0, 4), 10) : 0;
  const rating = Math.round(result.vote_average * 10) / 10;
  const match = Math.min(99, Math.round(rating * 10));

  return {
    id: `tmdb-${result.id}`,
    tmdbId: result.id,
    title: result.title,
    year,
    duration: "—",
    rating,
    genres: genresFromIds(result.genre_ids),
    match,
    poster: tmdbImage(result.poster_path),
    image: tmdbImage(result.backdrop_path || result.poster_path, "w780"),
    synopsis: result.overview || "",
    director: "—",
    isTmdbSearch: true as const,
  };
}
