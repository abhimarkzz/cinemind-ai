"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function SearchBar({ placeholder }: { placeholder?: string }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/discover/?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl glass-panel bg-surface-container/60 rounded-[2rem] p-4 flex items-center shadow-lg border border-white/10 group focus-within:border-primary/50 focus-within:shadow-[0_0_30px_rgba(208,188,255,0.2)] transition-all"
    >
      <span className="material-symbols-outlined text-outline ml-2 mr-4 text-[28px] group-focus-within:text-primary transition-colors">
        search
      </span>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-transparent border-none text-body-lg text-on-surface placeholder-on-surface-variant focus:ring-0 outline-none h-12 font-inter"
        placeholder={
          placeholder ??
          "What do you feel like watching? Try 'a gritty 90s thriller'..."
        }
        type="text"
      />
      <button
        type="button"
        aria-label="Voice search"
        className="bg-surface-variant p-3 rounded-full hover:bg-surface-bright transition-colors ml-2"
      >
        <span className="material-symbols-outlined text-primary">mic</span>
      </button>
    </form>
  );
}
