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
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl sm:text-4xl font-bold mb-3 text-center"
      >
        Memory Lane 📸
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-bestie-text/70 text-center mb-10 max-w-xl"
      >
        Every friendship has moments worth remembering. Here are a few of my
        favorites. 🤍
      </motion.p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-4xl">
        {MEMORY_GALLERY.map((memory, i) => (
          <motion.button
            key={memory.id}
            onClick={() => setActive(memory)}
            initial={{
              opacity: 0,
              y: 30,
              rotate: i % 2 === 0 ? -5 : 5,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            whileHover={{
              scale: 1.05,
              rotate: 0,
              y: -8,
            }}
            transition={{
              delay: i * 0.08,
              type: "spring",
            }}
            viewport={{ once: true }}
            className="group relative bg-white rounded-2xl p-3 shadow-xl border border-white/50 overflow-hidden"
            initial={{
  opacity: 0,
  y: 30,
  rotate: i % 2 === 0 ? -4 : 4,
}}
          >
            {/* Sticker */}

            <div className="absolute top-3 left-3 z-20 rounded-full bg-white/90 backdrop-blur px-2 py-1 text-[10px] font-semibold text-bestie-primary shadow">
              📖 Memory #{i + 1}
            </div>

            {/* Preview */}

            <div className="relative aspect-square overflow-hidden rounded-xl bg-bestie-secondary/60 flex items-center justify-center">
              {memory.image ? (
                <>
                  <img
                    src={memory.image}
                    alt={memory.title}
                    // fill
                    sizes="(max-width:768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <h3 className="text-white font-bold text-sm drop-shadow">
                      {memory.title}
                    </h3>

                    <p className="text-white/90 text-xs mt-1 line-clamp-2">
                      {memory.subtitle}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center p-4">
                  <span className="text-6xl">{memory.emoji}</span>

                  <h3 className="mt-4 font-bold">{memory.title}</h3>

                  <p className="text-xs text-bestie-text/70 mt-2 text-center">
                    {memory.subtitle}
                  </p>
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mt-12">
        <Button onClick={onContinue}>Continue →</Button>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            {" "}
            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
                y: 40,
              }}
              animate={{
                scale: 1,
                opacity: 1,
                y: 0,
              }}
              exit={{
                scale: 0.8,
                opacity: 0,
                y: 40,
              }}
              transition={{
                type: "spring",
                damping: 18,
              }}
              className="relative w-full max-w-lg rounded-3xl bg-white p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}

              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-20 h-10 w-10 rounded-full bg-white/90 shadow hover:scale-110 transition"
              >
                ✕
              </button>

              {/* Image */}

              <div className="relative aspect-square overflow-hidden rounded-2xl bg-bestie-secondary/60 flex items-center justify-center">
                {active.image ? (
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <span className="text-8xl">{active.emoji}</span>
                )}
              </div>

              {/* Content */}

              <div className="mt-6 text-center">
                <div className="inline-flex items-center rounded-full bg-bestie-secondary/60 px-3 py-1 text-xs font-semibold text-bestie-primary">
                  ✨ One of My Favorite Moments
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold text-bestie-text">
                  {active.title}
                </h2>

                <p className="mt-4 leading-relaxed text-bestie-text/75">
                  {active.subtitle}
                </p>
              </div>

              {/* Buttons */}

              <div className="mt-8 flex justify-center gap-4">
                <Button onClick={() => setActive(null)}>Close</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
