"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Typewriter } from "@/components/ui/Typewriter";
import { FloatingSticker } from "@/components/ui/FloatingSticker";

const LINES = ["Hey Bestie 👋", "I made something...", "Don't judge my coding skills 😂"];

interface WelcomeProps {
  onContinue: () => void;
}

export function Welcome({ onContinue }: WelcomeProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const done = lineIndex >= LINES.length - 1;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <FloatingSticker emoji="✨" className="top-[15%] left-[10%]" />
      <FloatingSticker emoji="🎈" className="top-[20%] right-[12%]" delay={1} slow />
      <FloatingSticker emoji="🌸" className="bottom-[18%] left-[15%]" delay={0.5} />

      <GlassCard className="max-w-lg w-full">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-6xl mb-4"
        >
          👋
        </motion.div>

        <div className="min-h-[4.5rem] font-display text-2xl sm:text-3xl font-bold text-bestie-text space-y-1">
          {LINES.slice(0, lineIndex + 1).map((line, i) => (
            <div key={line}>
              {i === lineIndex ? (
                <Typewriter
                  text={line}
                  speedMs={45}
                  onDone={() => {
                    if (i < LINES.length - 1) {
                      setTimeout(() => setLineIndex((prev) => prev + 1), 500);
                    }
                  }}
                />
              ) : (
                line
              )}
            </div>
          ))}
        </div>

        {done && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-6"
          >
            <Button onClick={onContinue}>Continue →</Button>
          </motion.div>
        )}
      </GlassCard>
    </div>
  );
}
