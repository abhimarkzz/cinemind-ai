export type Movie = {
  id: string;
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

export const movies: Movie[] = [
  {
    id: "interstellar",
    title: "Interstellar",
    year: 2014,
    duration: "2h 49m",
    rating: 9.2,
    genres: ["Sci-Fi", "Drama"],
    match: 98,
    trending: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7UF9_Kw_JVnUO5yCco0YRssCQO89Pla8Z9_q-TtCD-DftZ1esjiXt_KxZmQZqCzIkKOzyKEW6fF0zRO4RwCp3Upv0D4yRKGbGxefKfi6GbnFQvPAgwkpNv3L6e7QW46oNxQg4cYbjLTQUem3nN7vT51wx5lHYj2YRbYG_4bcKhjm5he4FcGTtbIrKPIqM9Y69KRoSzEJpTcoJEg1Gcs7h_zyDuCYRX5mMLHVE0H5WS4EH8fG9uuK8fA",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7UF9_Kw_JVnUO5yCco0YRssCQO89Pla8Z9_q-TtCD-DftZ1esjiXt_KxZmQZqCzIkKOzyKEW6fF0zRO4RwCp3Upv0D4yRKGbGxefKfi6GbnFQvPAgwkpNv3L6e7QW46oNxQg4cYbjLTQUem3nN7vT51wx5lHYj2YRbYG_4bcKhjm5he4FcGTtbIrKPIqM9Y69KRoSzEJpTcoJEg1Gcs7h_zyDuCYRX5mMLHVE0H5WS4EH8fG9uuK8fA",
    synopsis:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.",
    director: "Christopher Nolan",
    aiReason: "Matches your love for deep space exploration",
  },
  {
    id: "dune",
    title: "Dune",
    year: 2021,
    duration: "2h 35m",
    rating: 8.8,
    genres: ["Sci-Fi", "Adventure"],
    match: 94,
    trending: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuVYf5FkfM8IWk4M9LAhmbXiib5GakYvt3EHPPfsH-viuy2IPYwiZMRRyzHU03qdYoD03wFV7gKy-yq2W-Yg-d8d-k6SvMJ_-j7t1LIHfnVgtHJhnMUDhP361UobvQ8Otr0YEgOUrfcvt7BxUXypMpu4bvHD_ts02pDl26k1JqZ4ociAtObSd8_1HI3lrooPfXAb6mcrNuaI8k9TDCSE0ClhsbuZZWVgzzrDO8EIP55N8mnfveoWY43A",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBuVYf5FkfM8IWk4M9LAhmbXiib5GakYvt3EHPPfsH-viuy2IPYwiZMRRyzHU03qdYoD03wFV7gKy-yq2W-Yg-d8d-k6SvMJ_-j7t1LIHfnVgtHJhnMUDhP361UobvQ8Otr0YEgOUrfcvt7BxUXypMpu4bvHD_ts02pDl26k1JqZ4ociAtObSd8_1HI3lrooPfXAb6mcrNuaI8k9TDCSE0ClhsbuZZWVgzzrDO8EIP55N8mnfveoWY43A",
    synopsis:
      "Paul Atreides leads nomadic tribes in a battle to control the desert planet Arrakis, the only source of the most valuable substance in the universe.",
    director: "Denis Villeneuve",
  },
  {
    id: "blade-runner-2049",
    title: "Blade Runner 2049",
    year: 2017,
    duration: "2h 44m",
    rating: 8.9,
    genres: ["Sci-Fi", "Mystery"],
    match: 89,
    trending: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiyTDjMWzp0-4ces5zMOC4AVl4xAf9rs1gPdX25AYHuPvjiGb1s9u5vOZ6GF4yGRilJo8EFw-U-_z-CyOfJmn7QorR3ZTLQk8rvvW4bgLaFUGGlFrMfsNdl2JAZ3QTvgDY9XDVIW1oNZwqMUxmgha9DozfGF6Qtn1ifLm3C3ACvKaAu-mMAq8udwjcQWmqQL9iTYwnw4a4ElayRdihrWGh5uEE9s_94goAdNcGJsGp5RE2vtqpELk9Qg",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiyTDjMWzp0-4ces5zMOC4AVl4xAf9rs1gPdX25AYHuPvjiGb1s9u5vOZ6GF4yGRilJo8EFw-U-_z-CyOfJmn7QorR3ZTLQk8rvvW4bgLaFUGGlFrMfsNdl2JAZ3QTvgDY9XDVIW1oNZwqMUxmgha9DozfGF6Qtn1ifLm3C3ACvKaAu-mMAq8udwjcQWmqQL9iTYwnw4a4ElayRdihrWGh5uEE9s_94goAdNcGJsGp5RE2vtqpELk9Qg",
    synopsis:
      "Young blade runner K's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.",
    director: "Denis Villeneuve",
  },
  {
    id: "inception",
    title: "Inception",
    year: 2010,
    duration: "2h 28m",
    rating: 8.8,
    genres: ["Action", "Sci-Fi"],
    match: 85,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIfe6pJtYFlC3-KHT2j1qc5BXi_rXRoj9xiXJgdY5raqYwKjFVXjSfSTMWkEjPAr7kbXw-yAPouK6RbX-X1PcvDCLJyVZX1Sgk0SFK98v6JZhI8fuJz2AWjWemXL4oxiKXF2Yy5Rjm4d1C7OfyOPFCnhn2D2BQ0RcBmMFNEpEXQNdmFH2_QaVqTZ8ESixDXIMOumI8Ph6L0TEBwsEZedrH-UwoFsj0QYv8q_iSKfzqgrnMNJxNOiRXyA",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIfe6pJtYFlC3-KHT2j1qc5BXi_rXRoj9xiXJgdY5raqYwKjFVXjSfSTMWkEjPAr7kbXw-yAPouK6RbX-X1PcvDCLJyVZX1Sgk0SFK98v6JZhI8fuJz2AWjWemXL4oxiKXF2Yy5Rjm4d1C7OfyOPFCnhn2D2BQ0RcBmMFNEpEXQNdmFH2_QaVqTZ8ESixDXIMOumI8Ph6L0TEBwsEZedrH-UwoFsj0QYv8q_iSKfzqgrnMNJxNOiRXyA",
    synopsis:
      "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    director: "Christopher Nolan",
  },
  {
    id: "arrival",
    title: "Arrival",
    year: 2016,
    duration: "1h 56m",
    rating: 8.7,
    genres: ["Sci-Fi", "Drama"],
    match: 91,
    hiddenGem: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxE6fZGgr5kqHlK5aakH-IIaPYYai66nvmKHA3odC3cAVKW88u1KjCHIVOWIg3RMK28l7Ob5E8ADXAlKHcvPLZbGlPNn7JcbzbLhEPyv1A_MyX-gZVuumOOZDq79NPHh2VHIx2aVC9T5qmM5L5sRNZIGfOx5WiAF4BLQn1inf2p4Cq4udZ9K3AnrK7V4roHT1bCocXDxlTE9cg-RunkNS5RV3a_QgnFhS6jw219clUMy_yFKQorHDeiA",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxE6fZGgr5kqHlK5aakH-IIaPYYai66nvmKHA3odC3cAVKW88u1KjCHIVOWIg3RMK28l7Ob5E8ADXAlKHcvPLZbGlPNn7JcbzbLhEPyv1A_MyX-gZVuumOOZDq79NPHh2VHIx2aVC9T5qmM5L5sRNZIGfOx5WiAF4BLQn1inf2p4Cq4udZ9K3AnrK7V4roHT1bCocXDxlTE9cg-RunkNS5RV3a_QgnFhS6jw219clUMy_yFKQorHDeiA",
    synopsis:
      "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
    director: "Denis Villeneuve",
  },
  {
    id: "ex-machina",
    title: "Ex Machina",
    year: 2014,
    duration: "1h 48m",
    rating: 8.5,
    genres: ["Sci-Fi", "Thriller"],
    match: 87,
    hiddenGem: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0PY148NZstxEnbqL7nFL1TBXnh7SiLxdnfZ5X6CVSGSFiG7P2Zt5YrB1Lzpnxc1QZi8AJj8uCJRN7Wsynh-td25Eg9oc5HZjzabKQcSGabgvnDLzboBhAoHPHtktxfO9UsJ5_AGT5L9rjSPSuQZbWcH2R06pMnznzhwAjFAP5PzpafthWRm6DbPO6gHvj63UveAnV1DITcSlLh8X01ZBl4qF5YEeij2H1OaSfHAMpxCiZa65Jnd41PA",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0PY148NZstxEnbqL7nFL1TBXnh7SiLxdnfZ5X6CVSGSFiG7P2Zt5YrB1Lzpnxc1QZi8AJj8uCJRN7Wsynh-td25Eg9oc5HZjzabKQcSGabgvnDLzboBhAoHPHtktxfO9UsJ5_AGT5L9rjSPSuQZbWcH2R06pMnznzhwAjFAP5PzpafthWRm6DbPO6gHvj63UveAnV1DITcSlLh8X01ZBl4qF5YEeij2H1OaSfHAMpxCiZa65Jnd41PA",
    synopsis:
      "A young programmer is selected to participate in a ground-breaking experiment in synthetic intelligence by evaluating the human qualities of a highly advanced humanoid A.I.",
    director: "Alex Garland",
  },
  {
    id: "the-matrix",
    title: "The Matrix",
    year: 1999,
    duration: "2h 16m",
    rating: 9.0,
    genres: ["Action", "Sci-Fi"],
    match: 88,
    trending: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDGIX7LZFIFDDmK6LOe7fyhmr8B39CsJ8JQYGWqLaYJc_NOWU6qYlpwKs5WRir_lauRx3fRZesqjIPmDhYqod7W2jAv3up7FeP8cyFSePH7eFUZJbkOwVMphWt33DBLOw2ym4P9PwyGaDv5pVNk0dNP8eZ5CxA40zpgQfOHMdkXT7XZnVQEjhWOi1yFu4huLRx4JomsVViOwHdcyT3YCZjWBevJifsP2dHKvUU1hR-XzL8lVNGw_DDARQ",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDGIX7LZFIFDDmK6LOe7fyhmr8B39CsJ8JQYGWqLaYJc_NOWU6qYlpwKs5WRir_lauRx3fRZesqjIPmDhYqod7W2jAv3up7FeP8cyFSePH7eFUZJbkOwVMphWt33DBLOw2ym4P9PwyGaDv5pVNk0dNP8eZ5CxA40zpgQfOHMdkXT7XZnVQEjhWOi1yFu4huLRx4JomsVViOwHdcyT3YCZjWBevJifsP2dHKvUU1hR-XzL8lVNGw_DDARQ",
    synopsis:
      "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth about the nature of his reality.",
    director: "Lana & Lilly Wachowski",
  },
  {
    id: "gravity",
    title: "Gravity",
    year: 2013,
    duration: "1h 31m",
    rating: 8.4,
    genres: ["Sci-Fi", "Drama"],
    match: 82,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD13btCbL_2dP8yYMAoqoGBqA8L2kMLEFgwjtj6jDSweEeUqaj-KkZD2MBh9ie8cA3Cd8LwdnwS3HYHD3RZlFEKpopFagY4EpM7U8xFIwYf_K6FdUoa3W_3ltBsLD3ewpq0X_3LwZtJID4klRTJ44U2wZKjZWWEgqOU6fWg7PRUM54e-o2NtFyoK7GMuXYlGyepuQjleL4UP4Bsfj0XOejAvrivGghi7IYuzgsRtuKgQf7CZzeY5b8ZjQ",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD13btCbL_2dP8yYMAoqoGBqA8L2kMLEFgwjtj6jDSweEeUqaj-KkZD2MBh9ie8cA3Cd8LwdnwS3HYHD3RZlFEKpopFagY4EpM7U8xFIwYf_K6FdUoa3W_3ltBsLD3ewpq0X_3LwZtJID4klRTJ44U2wZKjZWWEgqOU6fWg7PRUM54e-o2NtFyoK7GMuXYlGyepuQjleL4UP4Bsfj0XOejAvrivGghi7IYuzgsRtuKgQf7CZzeY5b8ZjQ",
    synopsis:
      "Two astronauts work together to survive after an accident leaves them adrift in space with no hope of rescue.",
    director: "Alfonso Cuarón",
  },
];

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

export type DiscoverTab = "all" | "trending" | "ai-picks" | "hidden-gems";

export function getMovie(id: string) {
  return movies.find((m) => m.id === id);
}
