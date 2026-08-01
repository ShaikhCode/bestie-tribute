"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { FRIENDSHIP_STATS } from "@/constants/data";
import { useCountUp } from "@/hooks/useCountUp";

interface StatsProps {
  onContinue: () => void;
}

function StatCounter({
  label,
  value,
  emoji,
  subtitle,
  count = true,
  active,
  delay,
}: {
  label: string;
  value: number | string;
  emoji: string;
  subtitle?: string;
  count?: boolean;
  active: boolean;
  delay: number;
}) {
  const animated =
    typeof value === "number" ? useCountUp(value, active, 1400) : value;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{
        y: -8,
        scale: 1.04,
      }}
      className="rounded-2xl bg-white/60 backdrop-blur-lg p-5 shadow-lg border border-white/40"
    >
      <div className="text-4xl mb-2">{emoji}</div>

      <div className="font-display text-3xl font-extrabold text-bestie-primary">
        {typeof animated === "number" ? animated.toLocaleString() : animated}
      </div>

      <div className="mt-2 font-semibold text-bestie-text">{label}</div>

      {subtitle && (
        <p className="text-xs text-bestie-text/60 mt-2 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function Stats({ onContinue }: StatsProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <GlassCard className="max-w-2xl w-full">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8">
          Friendship Statistics
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {FRIENDSHIP_STATS.map((stat, i) => (
            <StatCounter
              key={stat.label}
              {...stat}
              active={active}
              delay={i * 0.1}
            />
          ))}
        </div>

        <div className="mt-10">
          <Button onClick={onContinue}>Continue →</Button>
        </div>
      </GlassCard>
    </div>
  );
}
