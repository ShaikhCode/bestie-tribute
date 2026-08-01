"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { RANDOM_MEMORIES } from "@/constants/data";

interface MemoryGeneratorProps {
  onContinue: () => void;
}

export function MemoryGenerator({ onContinue }: MemoryGeneratorProps) {
  const [current, setCurrent] = useState<number | null>(null);
  const [spins, setSpins] = useState(0);

  function generate() {
    setSpins((s) => s + 1);
    let next = Math.floor(Math.random() * RANDOM_MEMORIES.length);
    if (next === current) next = (next + 1) % RANDOM_MEMORIES.length;
    setCurrent(next);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <GlassCard className="max-w-md w-full">
        <h2 className="font-display text-2xl font-bold mb-2">Random Memory Generator</h2>
        <p className="font-body text-sm text-bestie-text/60 mb-6">Every click = another memory unlocked</p>

        <div className="min-h-[130px] flex items-center justify-center bg-white/50 rounded-2xl p-5 mb-6">
          <AnimatePresence mode="wait">
            {current === null ? (
              <motion.p key="empty" className="font-body text-bestie-text/50">
                Tap the button to generate a memory 🎲
              </motion.p>
            ) : (
              <motion.div
                key={current}
                initial={{ opacity: 0, rotateX: -90 }}
                animate={{ opacity: 1, rotateX: 0 }}
                exit={{ opacity: 0, rotateX: 90 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-3xl mb-2">{RANDOM_MEMORIES[current].emoji}</div>
                <p className="font-body font-medium">{RANDOM_MEMORIES[current].text}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button onClick={generate}>🎲 Generate Memory</Button>
          {spins >= 3 && (
            <Button variant="ghost" onClick={onContinue}>
              Okay, continue →
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
