"use client";

import { useState } from "react";
import Image from "next/image";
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
      <h2 className="font-display text-2xl sm:text-3xl font-bold mb-8 text-center">
        Memory Lane 📸
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 max-w-3xl">
        {MEMORY_GALLERY.map((memory, i) => (
          <motion.button
            key={memory.id}
            onClick={() => setActive(memory)}
            initial={{
              opacity: 0,
              y: 30,
              rotate: i % 2 === 0 ? -6 : 6,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              scale: 1.06,
              rotate: 0,
              zIndex: 10,
            }}
            transition={{
              delay: i * 0.08,
            }}
            viewport={{ once: true }}
            className="bg-white rounded-lg p-3 pb-8 shadow-glass"
            style={{
              rotate: i % 2 === 0 ? "-4deg" : "4deg",
            }}
          >
            {/* Preview */}
            <div className="relative aspect-square overflow-hidden rounded bg-bestie-secondary/60 flex items-center justify-center">
              {memory.image ? (
                <>
                  <Image
                    src={memory.image}
                    alt={memory.caption}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />

                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Caption */}
                  <div className="absolute bottom-2 left-2 right-2 text-white text-xs font-medium line-clamp-2">
                    {memory.caption}
                  </div>
                </>
              ) : (
                <span className="text-5xl">{memory.emoji}</span>
              )}
            </div>

            {!memory.image && (
              <p className="font-body text-xs mt-2 text-bestie-text/70 line-clamp-2">
                {memory.caption}
              </p>
            )}
          </motion.button>
        ))}
      </div>

      <div className="mt-10">
        <Button onClick={onContinue}>Continue →</Button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{
                scale: 0.7,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.7,
                opacity: 0,
              }}
              transition={{
                type: "spring",
                damping: 18,
              }}
              className="bg-white rounded-xl p-4 pb-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square overflow-hidden rounded bg-bestie-secondary/60 flex items-center justify-center">
                {active.image ? (
                  <Image
                    src={active.image}
                    alt={active.caption}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-8xl">{active.emoji}</span>
                )}
              </div>

              <p className="font-body text-center mt-5 text-bestie-text leading-relaxed">
                {active.caption}
              </p>

              <div className="flex justify-center mt-6">
                <Button onClick={() => setActive(null)}>Close</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}