import catalog from "@/data/movies.json";
import type { Movie } from "@/data/types";

export type { Movie, DiscoverTab } from "@/data/types";
export { genres, moods } from "@/data/types";

const data = catalog as { movies: Movie[]; syncedAt: string; source: string };

export const movies: Movie[] = data.movies;
export const catalogMeta = { syncedAt: data.syncedAt, source: data.source };

export function getMovie(id: string) {
  return movies.find((m) => m.id === id);
}

export function getMovieByTmdbId(tmdbId: number) {
  return movies.find((m) => m.tmdbId === tmdbId);
}
