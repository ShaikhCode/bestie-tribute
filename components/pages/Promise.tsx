"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

interface PromiseProps {
  onContinue: () => void;
}

const NO_DIALOGUES = [
  "Wait, no!",
  "You can't click me 😤",
  "Try again 😂",
  "Nope, still no.",
  "I'm built different (unclickable).",
  "This button has trust issues now.",
];

export function Promise({ onContinue }: PromiseProps) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const [noRotate, setNoRotate] = useState(0);
  const [dialogue, setDialogue] = useState<string | null>(null);
  const [promised, setPromised] = useState(false);

  function dodgeNo() {
    const maxX = 120;
    const maxY = 70;
    setNoPos({
      x: Math.random() * maxX * 2 - maxX,
      y: Math.random() * maxY * 2 - maxY,
    });
    setNoScale((s) => Math.max(s * 0.85, 0.35));
    setNoRotate(Math.random() * 60 - 30);
    setDialogue(NO_DIALOGUES[Math.floor(Math.random() * NO_DIALOGUES.length)]);
  }

  if (promised) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <GlassCard className="max-w-md w-full">
          <div className="text-5xl mb-4">🤝</div>
          <p className="font-display font-bold text-xl mb-6">Pact sealed. No takebacks.</p>
          <Button onClick={onContinue}>Continue →</Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <GlassCard className="max-w-md w-full relative overflow-visible">
        <div className="text-5xl mb-4">🫂</div>
        <p className="font-display font-bold text-xl mb-8">
          Promise you&apos;ll never become a stranger?
        </p>

        <div className="relative flex items-center justify-center gap-4 h-20">
          <Button onClick={() => setPromised(true)}>Promise 🤝</Button>

          <motion.div
            animate={{ x: noPos.x, y: noPos.y, scale: noScale, rotate: noRotate }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="absolute"
            style={{ left: "60%" }}
            onMouseEnter={dodgeNo}
          >
            <Button variant="secondary" onClick={dodgeNo}>
              No 😤
            </Button>
          </motion.div>
        </div>

        {dialogue && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 font-body text-sm text-bestie-text/70 italic"
          >
            {dialogue}
          </motion.p>
        )}
      </GlassCard>
    </div>
  );
}
