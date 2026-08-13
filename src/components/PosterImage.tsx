"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  title?: string;
};

export function PosterImage({ src, alt, className = "", title }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`bg-gradient-to-br from-surface-container-high via-primary/20 to-surface-variant flex items-center justify-center ${className}`}
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-4xl text-primary/40">movie</span>
        {title && (
          <span className="sr-only">{title}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
