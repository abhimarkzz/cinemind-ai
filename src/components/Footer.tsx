export function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-stack-lg border-t border-white/5 flex flex-col items-center gap-stack-md px-4 md:px-content-margin mb-20 md:mb-0">
      <div className="font-sora text-headline-md text-on-surface font-bold tracking-tighter">
        CineMind AI
      </div>
      <div className="flex flex-wrap justify-center gap-stack-md">
        {["Privacy", "Terms", "AI Methodology", "Contact"].map((item) => (
          <a
            key={item}
            href="#"
            className="font-inter text-metadata uppercase text-on-surface-variant hover:text-primary underline decoration-primary opacity-80 hover:opacity-100 transition-all"
          >
            {item}
          </a>
        ))}
      </div>
      <p className="font-inter text-metadata uppercase text-on-surface-variant mt-4 text-center max-w-lg">
        © 2026 CineMind AI. Your Cinema Personality: The Surrealist Architect.
      </p>
      <p className="font-inter text-[10px] text-on-surface-variant/60 text-center">
        Movie data provided by{" "}
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary"
        >
          TMDB
        </a>
        . This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </footer>
  );
}
