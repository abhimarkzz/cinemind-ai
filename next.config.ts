import type { NextConfig } from "next";
import { join } from "path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cinemind-ai",
  assetPrefix: "/cinemind-ai/",
  trailingSlash: true,
  outputFileTracingRoot: join(__dirname),
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "image.tmdb.org" },
    ],
  },
  env: {
    NEXT_PUBLIC_TMDB_API_KEY: process.env.NEXT_PUBLIC_TMDB_API_KEY || process.env.TMDB_API_KEY || "",
  },
};

export default nextConfig;
