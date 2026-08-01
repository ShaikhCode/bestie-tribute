"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  speedMs?: number;
  className?: string;
  onDone?: () => void;
  startDelayMs?: number;
}

export function Typewriter({ text, speedMs = 40, className = "", onDone, startDelayMs = 0 }: TypewriterProps) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          onDone?.();
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={className}>
      {shown}
      <span className="animate-pulse">|</span>
    </span>
  );
}
