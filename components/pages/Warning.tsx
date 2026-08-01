"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { WARNING_ITEMS } from "@/constants/data";

interface WarningProps {
  onContinue: () => void;
}

export function Warning({ onContinue }: WarningProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <GlassCard className="max-w-lg w-full border-2 !border-bestie-accent">
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="text-5xl mb-3"
        >
          ⚠️
        </motion.div>
        <h2 className="font-display text-2xl font-bold mb-5">Warning</h2>

        <ul className="space-y-3 text-left mb-8">
          {WARNING_ITEMS.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 * i }}
              className="flex items-center gap-3 font-body font-medium bg-white/50 rounded-2xl px-4 py-3"
            >
              <span className="text-bestie-primary text-xl">🚨</span>
              {item}
            </motion.li>
          ))}
        </ul>

        <Button onClick={onContinue}>I accept the risk 😤</Button>
      </GlassCard>
    </div>
  );
}
