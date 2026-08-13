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

function tmdbUrl(path, size = "w500") {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  // API returns /file.jpg — don't double-prefix size
  if (clean.startsWith(`/${size}/`)) return `${IMG}${clean}`;
  return `${IMG}/${size}${clean}`;
}

const STITCH = {
  interstellar:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD7UF9_Kw_JVnUO5yCco0YRssCQO89Pla8Z9_q-TtCD-DftZ1esjiXt_KxZmQZqCzIkKOzyKEW6fF0zRO4RwCp3Upv0D4yRKGbGxefKfi6GbnFQvPAgwkpNv3L6e7QW46oNxQg4cYbjLTQUem3nN7vT51wx5lHYj2YRbYG_4bcKhjm5he4FcGTtbIrKPIqM9Y69KRoSzEJpTcoJEg1Gcs7h_zyDuCYRX5mMLHVE0H5WS4EH8fG9uuK8fA",
  dune: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuVYf5FkfM8IWk4M9LAhmbXiib5GakYvt3EHPPfsH-viuy2IPYwiZMRRyzHU03qdYoD03wFV7gKy-yq2W-Yg-d8d-k6SvMJ_-j7t1LIHfnVgtHJhnMUDhP361UobvQ8Otr0YEgOUrfcvt7BxUXypMpu4bvHD_ts02pDl26k1JqZ4ociAtObSd8_1HI3lrooPfXAb6mcrNuaI8k9TDCSE0ClhsbuZZWVgzzrDO8EIP55N8mnfveoWY43A",
  bladeRunner2049:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAiyTDjMWzp0-4ces5zMOC4AVl4xAf9rs1gPdX25AYHuPvjiGb1s9u5vOZ6GF4yGRilJo8EFw-U-_z-CyOfJmn7QorR3ZTLQk8rvvW4bgLaFUGGlFrMfsNdl2JAZ3QTvgDY9XDVIW1oNZwqMUxmgha9DozfGF6Qtn1ifLm3C3ACvKaAu-mMAq8udwjcQWmqQL9iTYwnw4a4ElayRdihrWGh5uEE9s_94goAdNcGJsGp5RE2vtqpELk9Qg",
  inception:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCIfe6pJtYFlC3-KHT2j1qc5BXi_rXRoj9xiXJgdY5raqYwKjFVXjSfSTMWkEjPAr7kbXw-yAPouK6RbX-X1PcvDCLJyVZX1Sgk0SFK98v6JZhI8fuJz2AWjWemXL4oxiKXF2Yy5Rjm4d1C7OfyOPFCnhn2D2BQ0RcBmMFNEpEXQNdmFH2_QaVqTZ8ESixDXIMOumI8Ph6L0TEBwsEZedrH-UwoFsj0QYv8q_iSKfzqgrnMNJxNOiRXyA",
  arrival:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDxE6fZGgr5kqHlK5aakH-IIaPYYai66nvmKHA3odC3cAVKW88u1KjCHIVOWIg3RMK28l7Ob5E8ADXAlKHcvPLZbGlPNn7JcbzbLhEPyv1A_MyX-gZVuumOOZDq79NPHh2VHIx2aVC9T5qmM5L5sRNZIGfOx5WiAF4BLQn1inf2p4Cq4udZ9K3AnrK7V4roHT1bCocXDxlTE9cg-RunkNS5RV3a_QgnFhS6jw219clUMy_yFKQorHDeiA",
  exMachina:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD0PY148NZstxEnbqL7nFL1TBXnh7SiLxdnfZ5X6CVSGSFiG7P2Zt5YrB1Lzpnxc1QZi8AJj8uCJRN7Wsynh-td25Eg9oc5HZjzabKQcSGabgvnDLzboBhAoHPHtktxfO9UsJ5_AGT5L9rjSPSuQZbWcH2R06pMnznzhwAjFAP5PzpafthWRm6DbPO6gHvj63UveAnV1DITcSlLh8X01ZBl4qF5YEeij2H1OaSfHAMpxCiZa65Jnd41PA",
  matrix:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDGIX7LZFIFDDmK6LOe7fyhmr8B39CsJ8JQYGWqLaYJc_NOWU6qYlpwKs5WRir_lauRx3fRZesqjIPmDhYqod7W2jAv3up7FeP8cyFSePH7eFUZJbkOwVMphWt33DBLOw2ym4P9PwyGaDv5pVNk0dNP8eZ5CxA40zpgQfOHMdkXT7XZnVQEjhWOi1yFu4huLRx4JomsVViOwHdcyT3YCZjWBevJifsP2dHKvUU1hR-XzL8lVNGw_DDARQ",
  gravity:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD13btCbL_2dP8yYMAoqoGBqA8L2kMLEFgwjtj6jDSweEeUqaj-KkZD2MBh9ie8cA3Cd8LwdnwS3HYHD3RZlFEKpopFagY4EpM7U8xFIwYf_K6FdUoa3W_3ltBsLD3ewpq0X_3LwZtJID4klRTJ44U2wZKjZWWEgqOU6fWg7PRUM54e-o2NtFyoK7GMuXYlGyepuQjleL4UP4Bsfj0XOejAvrivGghi7IYuzgsRtuKgQf7CZzeY5b8ZjQ",
  profile:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAToBYAhkGHQNDvzLRZ5d29PckyTgu5AVM42e997i4jF76Hlgn_lanRFRQTxIuBQVOvGX5qWoWRYcgid67cfOtyj5QQSGhyto8UONIxUlHD_xybTJsArpO2deq_hNgooZWudVb6oMdeB7fliG6KF0m-UyUnkPX4RMzuU1I33TbY2iPreb0HxRrLb336Y6tcziLSfjaV4s1pYuMfUZ-IVZPmh-1OiNCmmI_OApPrqgWKmHOKPppR_btC4Q",
};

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
    poster: STITCH.interstellar,
    image: STITCH.interstellar,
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
    poster: STITCH.dune,
    image: STITCH.dune,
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
    poster: STITCH.bladeRunner2049,
    image: STITCH.bladeRunner2049,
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
    poster: STITCH.inception,
    image: STITCH.inception,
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
    poster: STITCH.arrival,
    image: STITCH.arrival,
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
    poster: STITCH.exMachina,
    image: STITCH.exMachina,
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
    poster: STITCH.matrix,
    image: STITCH.matrix,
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
    poster: STITCH.gravity,
    image: STITCH.gravity,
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
    poster: STITCH.dune,
    image: STITCH.interstellar,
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
    poster: STITCH.bladeRunner2049,
    image: STITCH.bladeRunner2049,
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
    poster: STITCH.exMachina,
    image: STITCH.arrival,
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
    poster: STITCH.interstellar,
    image: STITCH.interstellar,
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
    image: tmdbUrl(raw.backdrop_path, "original") || tmdbUrl(raw.poster_path, "w780") || "",
    poster: tmdbUrl(raw.poster_path, "w500") || "",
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
  console.log("No TMDB_API_KEY — using curated Stitch image catalog.");
  return FALLBACK.map((f) => ({
    id: slugify(f.title),
    tmdbId: f.tmdbId,
    title: f.title,
    year: f.year,
    duration: f.duration,
    rating: f.rating,
    genres: f.genres,
    match: f.match,
    image: f.image || f.poster,
    poster: f.poster,
    synopsis: f.synopsis,
    director: f.director,
    aiReason: f.aiReason,
    trending: f.trending ?? false,
    hiddenGem: f.hiddenGem ?? false,
  }));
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
