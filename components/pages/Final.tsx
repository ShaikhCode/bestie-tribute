"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { GlassCard } from "@/components/ui/GlassCard";
import { FloatingSticker } from "@/components/ui/FloatingSticker";
import { FINAL_MESSAGE_LINES } from "@/constants/data";

export function Final() {
  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ["#FF8FAB", "#FFE66D", "#C8B6FF", "#B8F2E6"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ["#FF8FAB", "#FFE66D", "#C8B6FF", "#B8F2E6"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    const firework = setTimeout(() => {
      confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 } });
    }, 400);

    return () => clearTimeout(firework);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center overflow-hidden">
      <FloatingSticker emoji="🌟" className="top-[12%] left-[8%]" />
      <FloatingSticker emoji="✨" className="top-[18%] right-[10%]" delay={0.6} slow />
      <FloatingSticker emoji="🎉" className="bottom-[15%] left-[12%]" delay={0.3} />
      <FloatingSticker emoji="💫" className="bottom-[20%] right-[8%]" delay={0.9} slow />

      <GlassCard className="max-w-lg w-full">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-6"
        >
          🌟
        </motion.div>

        <div className="space-y-3">
          {FINAL_MESSAGE_LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.4 }}
              className="font-display font-semibold text-lg sm:text-xl text-bestie-text"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
