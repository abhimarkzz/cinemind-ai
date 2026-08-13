export type Movie = {
  id: string;
  tmdbId: number;
  title: string;
  year: number;
  duration: string;
  rating: number;
  genres: string[];
  match: number;
  image: string;
  poster: string;
  synopsis: string;
  director: string;
  aiReason?: string;
  trending?: boolean;
  hiddenGem?: boolean;
};

export type DiscoverTab = "all" | "trending" | "ai-picks" | "hidden-gems";

export const moods = [
  { emoji: "🧠", label: "Mind-bending", query: "mind-bending sci-fi" },
  { emoji: "🚀", label: "Adventurous", query: "adventure space" },
  { emoji: "🌑", label: "Atmospheric", query: "atmospheric drama" },
  { emoji: "🕵️‍♂️", label: "Gritty Mystery", query: "mystery thriller" },
];

export const genres = [
  "All",
  "Sci-Fi",
  "Drama",
  "Thriller",
  "Action",
  "Mystery",
  "Adventure",
];
