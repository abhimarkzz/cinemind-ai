"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { movies } from "@/lib/movies";
import { PosterImage } from "@/components/PosterImage";

type Message = {
  role: "user" | "assistant";
  content: string;
  links?: { label: string; href: string }[];
};

const suggestions = [
  "Something like Interstellar but shorter",
  "Best sci-fi from the last 5 years",
  "A mind-bending thriller for tonight",
];

function getResponse(input: string): Omit<Message, "role"> {
  const lower = input.toLowerCase();

  if (lower.includes("interstellar") || lower.includes("space")) {
    return {
      content:
        "Interstellar is perfect for you: cosmic scale, time dilation, and a father-daughter emotional core. Pair it with Arrival for a similar wonder-at-the-universe vibe.",
      links: [
        { label: "Interstellar", href: "/movie/interstellar/" },
        { label: "Arrival", href: "/movie/arrival/" },
      ],
    };
  }
  if (lower.includes("thriller") || lower.includes("mind")) {
    return {
      content:
        "For a gritty thriller tonight, Ex Machina delivers slow-burn tension. If you want sci-fi noir, Blade Runner 2049 is unmatched.",
      links: [
        { label: "Ex Machina", href: "/movie/ex-machina/" },
        { label: "Blade Runner 2049", href: "/movie/blade-runner-2049/" },
      ],
    };
  }
  if (lower.includes("short") || lower.includes("quick")) {
    return {
      content:
        "For something shorter but impactful, try Gravity (91 min) or Ex Machina (108 min) — both deliver big ideas without a long runtime.",
      links: [
        { label: "Gravity", href: "/movie/gravity/" },
        { label: "Ex Machina", href: "/movie/ex-machina/" },
      ],
    };
  }

  return {
    content:
      "Based on your taste profile — deep space narratives, high-concept sci-fi, and emotional stakes — I'd recommend Interstellar or Dune. Both blend spectacle with profound human themes.",
    links: [
      { label: "Interstellar", href: "/movie/interstellar/" },
      { label: "Dune", href: "/movie/dune/" },
    ],
  };
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your CineMind AI copilot. Tell me what you're in the mood for — a genre, a feeling, or a film you loved — and I'll find your perfect match.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const response = getResponse(text);
      setMessages((prev) => [...prev, { role: "assistant", ...response }]);
      setLoading(false);
    }, 900);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <main className="w-full max-w-4xl mx-auto px-4 md:px-content-margin py-stack-lg flex flex-col min-h-[calc(100vh-10rem)] animate-fade-in">
      <div className="mb-stack-lg">
        <div className="flex items-center gap-2 mb-2">
          <span className="material-symbols-outlined text-primary text-[32px] ai-pulse">
            psychology
          </span>
          <h1 className="font-sora text-headline-md text-on-surface">AI Copilot</h1>
        </div>
        <p className="font-inter text-body-md text-on-surface-variant">
          Your personal film curator — powered by CineMind AI.
        </p>
      </div>

      <div className="flex-1 flex flex-col gap-stack-md mb-stack-lg overflow-y-auto max-h-[50vh] md:max-h-[55vh] pr-1">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[90%] px-5 py-4 rounded-2xl font-inter text-body-md leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary-container/30 text-on-surface border border-primary/20 rounded-br-md"
                  : "glass-panel bg-surface-container/60 text-on-surface border border-white/10 rounded-bl-md"
              }`}
            >
              {msg.content}
              {msg.links && msg.links.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-white/10">
                  {msg.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1 bg-primary/15 text-primary px-3 py-1.5 rounded-full text-sm hover:bg-primary/25 transition-colors border border-primary/20"
                    >
                      <span className="material-symbols-outlined text-[16px]">movie</span>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="glass-panel bg-surface-container/60 px-5 py-4 rounded-2xl rounded-bl-md flex gap-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary animate-pulse"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="flex flex-wrap gap-2 mb-stack-md">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => sendMessage(s)}
            disabled={loading}
            className="glass-panel bg-surface-container/40 text-on-surface-variant hover:text-primary border border-white/10 hover:border-primary/30 px-4 py-2 rounded-full font-inter text-body-md transition-colors disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-panel bg-surface-container/60 rounded-[2rem] p-2 md:p-3 flex items-center gap-2 border border-white/10 focus-within:border-primary/40 focus-within:shadow-[0_0_30px_rgba(208,188,255,0.15)] transition-all sticky bottom-28 md:bottom-4"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about films, moods, or recommendations..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 font-inter text-body-md text-on-surface placeholder-on-surface-variant"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary p-3 rounded-full disabled:opacity-50 hover:scale-105 active:scale-95 transition-transform flex-shrink-0"
        >
          <span className="material-symbols-outlined">send</span>
        </button>
      </form>

      <section className="mt-section-gap hidden md:block">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">Quick Picks</h2>
        <div className="grid grid-cols-4 gap-gutter">
          {movies.slice(0, 4).map((movie) => (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}/`}
              className="glass-panel bg-surface-container/40 rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors group"
            >
              <PosterImage
                src={movie.poster}
                alt={movie.title}
                title={movie.title}
                className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3">
                <p className="font-inter text-body-md font-semibold text-on-surface truncate">
                  {movie.title}
                </p>
                <p className="font-inter text-metadata uppercase text-primary">
                  {movie.match}% match
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
