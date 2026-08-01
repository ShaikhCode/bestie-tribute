"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { REASONS_YOURE_ANNOYING } from "@/constants/data";

interface ReasonsProps {
  onContinue: () => void;
}

export function Reasons({ onContinue }: ReasonsProps) {
  const [revealed, setRevealed] = useState<number[]>([]);
  const allRevealed = revealed.length === REASONS_YOURE_ANNOYING.length;

  function reveal(i: number) {
    setRevealed((prev) => (prev.includes(i) ? prev : [...prev, i]));
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center py-24">
      <GlassCard className="max-w-lg w-full">
        <h2 className="font-display text-2xl font-bold mb-2">Reasons You&apos;re Annoying</h2>
        <p className="font-body text-sm text-bestie-text/60 mb-6">(tap each card)</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {REASONS_YOURE_ANNOYING.map((reason, i) => (
            <motion.button
              key={reason.text}
              onClick={() => reveal(i)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-white/60 rounded-2xl px-4 py-4 text-left font-body font-medium min-h-[84px] flex items-center gap-2"
            >
              <span className="text-2xl">{reason.emoji}</span>
              <AnimatePresence mode="wait">
                {revealed.includes(i) ? (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {reason.text}
                  </motion.span>
                ) : (
                  <motion.span key="hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-bestie-text/40">
                    Tap to reveal...
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <p className="font-display font-bold text-lg text-bestie-primary">
                Just kidding... You&apos;re amazing ❤️
              </p>
              <Button onClick={onContinue}>Keep going →</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
}
