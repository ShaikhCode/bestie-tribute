"use client";

import { motion } from "framer-motion";
import { PASSPORT_STOPS } from "@/constants/data";
import { PageId } from "@/types";

interface PassportStripProps {
  currentPage: PageId;
}

/**
 * The "Bestie Passport" — a horizontal strip of stamps that fills in as the
 * visitor moves through the friendship journey. Doubles as a progress bar,
 * but framed as a keepsake rather than a loading indicator.
 */
export function PassportStrip({ currentPage }: PassportStripProps) {
  const currentIndex = PASSPORT_STOPS.findIndex((s) => s.id === currentPage);

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-xl">
      <div className="glass-card !rounded-full flex items-center justify-between px-3 py-2 overflow-x-auto no-scrollbar gap-1">
        {PASSPORT_STOPS.map((stop, i) => {
          const visited = i <= currentIndex;
          return (
            <div key={stop.id} className="flex flex-col items-center flex-1 min-w-[28px]">
              <motion.div
                animate={
                  visited
                    ? { scale: [0.5, 1.15, 1], rotate: [-8, 4, -4] }
                    : { scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.5 }}
                className={`stamp w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm ${
                  visited ? "bg-bestie-accent/70" : "bg-white/40 grayscale opacity-50"
                }`}
                title={stop.label}
              >
                {stop.emoji}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
