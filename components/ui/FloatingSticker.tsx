"use client";

interface FloatingStickerProps {
  emoji: string;
  className?: string;
  delay?: number;
  slow?: boolean;
}

/**
 * A floating emoji/sticker used for ambient decoration. Positioned via
 * className (Tailwind's absolute/top/left utilities) from the caller.
 */
export function FloatingSticker({ emoji, className = "", delay = 0, slow = false }: FloatingStickerProps) {
  return (
    <span
      className={`absolute select-none pointer-events-none text-3xl sm:text-4xl ${
        slow ? "animate-float-slow" : "animate-float"
      } ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      {emoji}
    </span>
  );
}
