"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { movies } from "@/lib/movies";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Something like Interstellar but shorter",
  "Best sci-fi from the last 5 years",
  "A mind-bending thriller for tonight",
];

const responses: Record<string, string> = {
  default:
    "Based on your taste profile — deep space narratives, high-concept sci-fi, and emotional stakes — I'd recommend **Interstellar** or **Arrival**. Both blend spectacle with profound human themes. Want me to compare them?",
  interstellar:
    "Interstellar is perfect for you: cosmic scale, time dilation, and a father-daughter emotional core. Pair it with **Contact** (1997) for a similar wonder-at-the-universe vibe, or **Ad Astra** for a more introspective space journey.",
  thriller:
    "For a gritty thriller tonight, try **Prisoners** or **Zodiac** — both atmospheric and slow-burn. If you want sci-fi noir, **Blade Runner 2049** is unmatched.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("interstellar")) return responses.interstellar;
  if (lower.includes("thriller") || lower.includes("mind")) return responses.thriller;
  return responses.default;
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

  function sendMessage(text: string) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: getResponse(text) },
      ]);
      setLoading(false);
    }, 900);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <main className="w-full max-w-4xl mx-auto px-content-margin py-stack-lg flex flex-col min-h-[calc(100vh-10rem)]">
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

      <div className="flex-1 flex flex-col gap-stack-md mb-stack-lg overflow-y-auto">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] px-5 py-4 rounded-2xl font-inter text-body-md leading-relaxed ${
                msg.role === "user"
                  ? "bg-primary-container/30 text-on-surface border border-primary/20"
                  : "glass-panel bg-surface-container/60 text-on-surface border border-white/10"
              }`}
            >
              {msg.content.split("**").map((part, j) =>
                j % 2 === 1 ? <strong key={j}>{part}</strong> : part
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="glass-panel bg-surface-container/60 px-5 py-4 rounded-2xl flex gap-2">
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
      </div>

      <div className="flex flex-wrap gap-2 mb-stack-md">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => sendMessage(s)}
            className="glass-panel bg-surface-container/40 text-on-surface-variant hover:text-primary border border-white/10 hover:border-primary/30 px-4 py-2 rounded-full font-inter text-body-md transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="glass-panel bg-surface-container/60 rounded-[2rem] p-3 flex items-center gap-2 border border-white/10 focus-within:border-primary/40 transition-all">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about films, moods, or recommendations..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 font-inter text-body-md text-on-surface placeholder-on-surface-variant"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-gradient-to-r from-primary to-inverse-primary text-on-primary p-3 rounded-full disabled:opacity-50 hover:scale-105 transition-transform"
        >
          <span className="material-symbols-outlined">send</span>
        </button>
      </form>

      <section className="mt-section-gap">
        <h2 className="font-sora text-headline-md text-on-surface mb-stack-lg">
          Quick Picks
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
          {movies.slice(0, 4).map((movie) => (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}`}
              className="glass-panel bg-surface-container/40 rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors group"
            >
              <img
                src={movie.poster}
                alt={movie.title}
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
