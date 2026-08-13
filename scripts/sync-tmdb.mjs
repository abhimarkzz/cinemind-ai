#!/usr/bin/env node
/**
 * Fetches movie data from TMDB and writes src/data/movies.json.
 * Requires TMDB_API_KEY env var. Falls back to curated data if missing.
 */
import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "../src/data/movies.json");
const API_KEY = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p";

function img(path, size = "w500") {
  return path ? `${IMG}/${size}${path}` : null;
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function runtime(minutes) {
  if (!minutes) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

const FALLBACK = [
  {
    tmdbId: 157336,
    title: "Interstellar",
    year: 2014,
    duration: "2h 49m",
    rating: 8.5,
    genres: ["Sci-Fi", "Drama"],
    match: 98,
    trending: true,
    posterPath: "/w500/gEU2QniE6E77NI6CUCUmg5EN0G0.jpg",
    backdropPath: "/original/628Dep6AxEtDxjZoGP78TSOx7LW.jpg",
    synopsis:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    director: "Christopher Nolan",
    aiReason: "Matches your love for deep space exploration",
  },
  {
    tmdbId: 438631,
    title: "Dune",
    year: 2021,
    duration: "2h 35m",
    rating: 8.0,
    genres: ["Sci-Fi", "Adventure"],
    match: 94,
    trending: true,
    posterPath: "/w500/d5NX3KkBHeMXMI4dG3e7wi1lhAU.jpg",
    backdropPath: "/original/jYr2kWDQV41iGG3FBJ4o0mC1TVf.jpg",
    synopsis:
      "Paul Atreides leads nomadic tribes in a battle to control the desert planet Arrakis.",
    director: "Denis Villeneuve",
  },
  {
    tmdbId: 335984,
    title: "Blade Runner 2049",
    year: 2017,
    duration: "2h 44m",
    rating: 8.0,
    genres: ["Sci-Fi", "Mystery"],
    match: 89,
    trending: true,
    posterPath: "/w500/gajva2Dljws8R5sImeyPM9ewRWN.jpg",
    backdropPath: "/original/enWji9cMGnb5HpEg3R2f1UwbBKw.jpg",
    synopsis:
      "Young blade runner K's discovery leads him to track down former blade runner Rick Deckard.",
    director: "Denis Villeneuve",
  },
  {
    tmdbId: 27205,
    title: "Inception",
    year: 2010,
    duration: "2h 28m",
    rating: 8.4,
    genres: ["Action", "Sci-Fi"],
    match: 85,
    posterPath: "/w500/edv5CWhvXQx0ifYwVFVe8aMjXIm.jpg",
    backdropPath: "/original/s3TBrRGB1iav7gFOCNx3hKtGuIq.jpg",
    synopsis:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    director: "Christopher Nolan",
  },
  {
    tmdbId: 329865,
    title: "Arrival",
    year: 2016,
    duration: "1h 56m",
    rating: 7.6,
    genres: ["Sci-Fi", "Drama"],
    match: 91,
    hiddenGem: true,
    posterPath: "/w500/x2FJ7tcl6MmjWzYgU2xL7L1WxR6.jpg",
    backdropPath: "/original/xZFONXj3yT2w9HoTw2P5o0j4O4V.jpg",
    synopsis:
      "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear.",
    director: "Denis Villeneuve",
  },
  {
    tmdbId: 264660,
    title: "Ex Machina",
    year: 2014,
    duration: "1h 48m",
    rating: 7.6,
    genres: ["Sci-Fi", "Thriller"],
    match: 87,
    hiddenGem: true,
    posterPath: "/w500/bNC7JExvjaRM0QA5Om5sCZ0t1Kk.jpg",
    backdropPath: "/original/xoXDgWLl24E3ixo8RKhVeeMpM3.jpg",
    synopsis:
      "A young programmer is selected to evaluate the human qualities of a highly advanced humanoid A.I.",
    director: "Alex Garland",
  },
  {
    tmdbId: 603,
    title: "The Matrix",
    year: 1999,
    duration: "2h 16m",
    rating: 8.2,
    genres: ["Action", "Sci-Fi"],
    match: 88,
    trending: true,
    posterPath: "/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdropPath: "/original/icmmLn4CWA1tPpCbLHBp0HlwID.jpg",
    synopsis:
      "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    director: "Lana & Lilly Wachowski",
  },
  {
    tmdbId: 49047,
    title: "Gravity",
    year: 2013,
    duration: "1h 31m",
    rating: 7.2,
    genres: ["Sci-Fi", "Drama"],
    match: 82,
    posterPath: "/w500/uQp2mi7S14wP76MLmadag7z0TxI.jpg",
    backdropPath: "/original/7hSkQsaj0e4Bn7hH2JDyz8zz8G9.jpg",
    synopsis:
      "Two astronauts work together to survive after an accident leaves them adrift in space.",
    director: "Alfonso Cuarón",
  },
  {
    tmdbId: 693134,
    title: "Dune: Part Two",
    year: 2024,
    duration: "2h 46m",
    rating: 8.3,
    genres: ["Sci-Fi", "Adventure"],
    match: 96,
    trending: true,
    posterPath: "/w500/1pdfLvkbY9ohJlFzZR86Iz6CaUq.jpg",
    backdropPath: "/original/xOMo8BRK7PfeJv9JC4ua5zXPebG.jpg",
    synopsis:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family.",
    director: "Denis Villeneuve",
  },
  {
    tmdbId: 78,
    title: "Blade Runner",
    year: 1982,
    duration: "1h 57m",
    rating: 7.9,
    genres: ["Sci-Fi", "Mystery"],
    match: 84,
    hiddenGem: true,
    posterPath: "/w500/63N9uy8II9MHA2DEm3QJ4M2KX3Q.jpg",
    backdropPath: "/original/kGzFbGhp99zva6oZdfWz03Y25c.jpg",
    synopsis:
      "A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth.",
    director: "Ridley Scott",
  },
  {
    tmdbId: 348,
    title: "Alien",
    year: 1979,
    duration: "1h 57m",
    rating: 8.2,
    genres: ["Sci-Fi", "Thriller"],
    match: 86,
    hiddenGem: true,
    posterPath: "/w500/vfrQkZPIxq6Kba77q6RxOcMCTqb.jpg",
    backdropPath: "/original/amrudD8MDescK1CsXsYFqHaP2iu.jpg",
    synopsis:
      "The crew of a commercial spacecraft encounters a deadly lifeform after investigating an unknown transmission.",
    director: "Ridley Scott",
  },
  {
    tmdbId: 62,
    title: "2001: A Space Odyssey",
    year: 1968,
    duration: "2h 29m",
    rating: 8.1,
    genres: ["Sci-Fi", "Mystery"],
    match: 90,
    hiddenGem: true,
    posterPath: "/w500/6SfS5-50IP0d11OcXj2_Bsq0gJc.jpg",
    backdropPath: "/original/xwrvahgcGz2irM1778xNxzC1T2q.jpg",
    synopsis:
      "Humanity finds a mysterious object buried beneath the lunar surface and sets off to find its origins.",
    director: "Stanley Kubrick",
  },
];

async function tmdbFetch(path) {
  const sep = path.includes("?") ? "&" : "?";
  const res = await fetch(`${BASE}${path}${sep}api_key=${API_KEY}`);
  if (!res.ok) throw new Error(`TMDB ${path}: ${res.status}`);
  return res.json();
}

function toMovie(raw, extra = {}) {
  const genres = (raw.genres || []).map((g) =>
    g.name === "Science Fiction" ? "Sci-Fi" : g.name
  );
  const rating = raw.vote_average ? Math.round(raw.vote_average * 10) / 10 : 7.5;
  const match = Math.min(99, Math.round(rating * 10 + (raw.popularity ? Math.min(10, raw.popularity / 30) : 0)));

  return {
    id: slugify(raw.title),
    tmdbId: raw.id,
    title: raw.title,
    year: raw.release_date ? parseInt(raw.release_date.slice(0, 4), 10) : 0,
    duration: runtime(raw.runtime),
    rating,
    genres: genres.length ? genres.slice(0, 3) : ["Sci-Fi"],
    match,
    image: img(raw.backdrop_path, "original") || img(raw.poster_path, "w780") || "",
    poster: img(raw.poster_path, "w500") || "",
    synopsis: raw.overview || "No synopsis available.",
    director: extra.director || "—",
    aiReason: extra.aiReason,
    trending: extra.trending ?? false,
    hiddenGem: extra.hiddenGem ?? (rating >= 7.5 && (raw.popularity || 0) < 50),
  };
}

async function fetchDetails(id) {
  const data = await tmdbFetch(`/movie/${id}?append_to_response=credits`);
  const director =
    data.credits?.crew?.find((c) => c.job === "Director")?.name || "—";
  return toMovie(data, { director });
}

async function syncFromApi() {
  console.log("Fetching from TMDB API...");
  const endpoints = [
    "/trending/movie/week",
    "/movie/popular",
    "/discover/movie?with_genres=878&sort_by=vote_average.desc&vote_count.gte=500",
    "/discover/movie?with_genres=53&sort_by=vote_average.desc&vote_count.gte=300",
  ];

  const seen = new Set();
  const ids = [];

  for (const ep of endpoints) {
    const data = await tmdbFetch(ep);
    for (const m of data.results || []) {
      if (!seen.has(m.id) && m.poster_path) {
        seen.add(m.id);
        ids.push(m.id);
      }
    }
  }

  // Ensure curated essentials are included
  for (const f of FALLBACK) {
    if (!seen.has(f.tmdbId)) {
      seen.add(f.tmdbId);
      ids.unshift(f.tmdbId);
    }
  }

  const movies = [];
  for (const id of ids.slice(0, 28)) {
    try {
      const movie = await fetchDetails(id);
      if (movie.poster) movies.push(movie);
      await new Promise((r) => setTimeout(r, 80));
    } catch (e) {
      console.warn(`Skip ${id}:`, e.message);
    }
  }

  // Mark top trending
  movies.slice(0, 6).forEach((m) => {
    m.trending = true;
  });

  return movies.sort((a, b) => b.match - a.match);
}

function syncFromFallback() {
  console.log("No TMDB_API_KEY — using curated fallback catalog.");
  return FALLBACK.map((f) => {
    const poster = f.posterPath.startsWith("http")
      ? f.posterPath
      : `${IMG}${f.posterPath}`;
    const image = f.backdropPath.startsWith("http")
      ? f.backdropPath
      : `${IMG}${f.backdropPath.replace("/original", "/original")}`;
    return {
      id: slugify(f.title),
      tmdbId: f.tmdbId,
      title: f.title,
      year: f.year,
      duration: f.duration,
      rating: f.rating,
      genres: f.genres,
      match: f.match,
      image: image.includes("image.tmdb.org") ? image : poster,
      poster,
      synopsis: f.synopsis,
      director: f.director,
      aiReason: f.aiReason,
      trending: f.trending ?? false,
      hiddenGem: f.hiddenGem ?? false,
    };
  });
}

async function main() {
  mkdirSync(dirname(OUT), { recursive: true });
  let movies;
  try {
    movies = API_KEY ? await syncFromApi() : syncFromFallback();
  } catch (e) {
    console.error("TMDB sync failed, using fallback:", e.message);
    movies = syncFromFallback();
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    source: API_KEY ? "tmdb" : "fallback",
    movies,
  };

  writeFileSync(OUT, JSON.stringify(payload, null, 2));
  console.log(`Wrote ${movies.length} movies → ${OUT}`);
}

main();
