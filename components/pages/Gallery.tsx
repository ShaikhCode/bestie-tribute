"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MEMORY_GALLERY } from "@/constants/data";
import { MemoryCard } from "@/types";

interface GalleryProps {
  onContinue: () => void;
}

export function Gallery({ onContinue }: GalleryProps) {
  const [active, setActive] = useState<MemoryCard | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8 text-center">Memory Lane 📸</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl">
        {MEMORY_GALLERY.map((memory, i) => (
          <motion.button
            key={memory.id}
            onClick={() => setActive(memory)}
            initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -6 : 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            transition={{ delay: i * 0.08 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg p-3 pb-8 shadow-glass"
            style={{ rotate: i % 2 === 0 ? "-4deg" : "4deg" }}
          >
            <div className="aspect-square bg-bestie-secondary/60 rounded flex items-center justify-center text-4xl">
              {memory.emoji}
            </div>
            <p className="font-body text-xs mt-2 text-bestie-text/70 line-clamp-2">{memory.caption}</p>
          </motion.button>
        ))}
      </div>

      <div className="mt-10">
        <Button onClick={onContinue}>Continue →</Button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", damping: 18 }}
              className="bg-white rounded-xl p-4 pb-10 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-square bg-bestie-secondary/60 rounded flex items-center justify-center text-7xl">
                {active.emoji}
              </div>
              <p className="font-body text-center mt-4 text-bestie-text">{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
