import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center animate-fade-in">
      <span className="material-symbols-outlined text-7xl text-primary/50 mb-6">movie_off</span>
      <h1 className="font-sora text-headline-lg text-on-surface mb-3">Film Not Found</h1>
      <p className="font-inter text-body-lg text-on-surface-variant mb-8 max-w-md">
        This title isn&apos;t in our library yet. Try discovering something new with AI.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/discover/"
          className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary font-inter font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <span className="material-symbols-outlined">explore</span>
          Discover Films
        </Link>
        <Link
          href="/"
          className="glass-panel text-on-surface font-inter px-6 py-3 rounded-full hover:bg-surface/50 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
