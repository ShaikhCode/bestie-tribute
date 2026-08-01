"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const MESSAGES = ["Scanning Memories...", "Finding Best Friend...", "Loading Chaos...", "Friendship Detected ✅"];

interface LoadingProps {
  onDone: () => void;
}

export function Loading({ onDone }: LoadingProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + 4, 100);
        setMessageIndex(Math.min(Math.floor(next / (100 / MESSAGES.length)), MESSAGES.length - 1));
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 900);
        }
        return next;
      });
    }, 90);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <GlassCard className="max-w-md w-full">
        <div className="text-5xl mb-4">🛫</div>
        <p className="font-display font-semibold text-lg mb-6">{MESSAGES[messageIndex]}</p>

        <div className="w-full h-4 rounded-full bg-white/60 overflow-hidden border border-white/70">
          <motion.div
            className="h-full bg-bestie-primary rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        <p className="mt-3 font-body text-sm text-bestie-text/70">{progress}%</p>
      </GlassCard>
    </div>
  );
}
