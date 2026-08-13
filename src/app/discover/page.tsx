import { Suspense } from "react";
import { DiscoverClient } from "@/components/DiscoverClient";
import { movies } from "@/lib/movies";

export default function DiscoverPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-on-surface-variant">Loading...</div>}>
      <DiscoverClient movies={movies} />
    </Suspense>
  );
}
