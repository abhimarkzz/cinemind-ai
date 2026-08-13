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
      <p className="font-inter text-metadata uppercase text-on-surface-variant mt-4 text-center">
        © 2026 CineMind AI. Your Cinema Personality: The Surrealist Architect.
      </p>
    </footer>
  );
}
