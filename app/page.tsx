"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageId } from "@/types";
import { PassportStrip } from "@/components/ui/PassportStrip";
import { HiddenFeatures } from "@/components/HiddenFeatures";
import { Welcome } from "@/components/pages/Welcome";
import { Loading } from "@/components/pages/Loading";
import { Warning } from "@/components/pages/Warning";
import { Reasons } from "@/components/pages/Reasons";
import { Gallery } from "@/components/pages/Gallery";
import { Stats } from "@/components/pages/Stats";
import { MemoryGenerator } from "@/components/pages/MemoryGenerator";
import { Quiz } from "@/components/pages/Quiz";
import { Promise as PromisePage } from "@/components/pages/Promise";
import { Final } from "@/components/pages/Final";

const FLOW: PageId[] = [
  "welcome",
  "loading",
  "warning",
  "reasons",
  "gallery",
  "stats",
  "generator",
  "quiz",
  "promise",
  "final",
];

export default function Home() {
  const [step, setStep] = useState(0);
  const current = FLOW[step];

  function next() {
    setStep((s) => Math.min(s + 1, FLOW.length - 1));
  }

// Purely decorative — lazy-loaded client-side only so it never blocks
// first paint of the actual content.
  return (
    <main className="relative">
      <PassportStrip currentPage={current} />
      <HiddenFeatures />

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {current === "welcome" && <Welcome onContinue={next} />}
          {current === "loading" && <Loading onDone={next} />}
          {current === "warning" && <Warning onContinue={next} />}
          {current === "reasons" && <Reasons onContinue={next} />}
          {current === "gallery" && <Gallery onContinue={next} />}
          {current === "stats" && <Stats onContinue={next} />}
          {current === "generator" && <MemoryGenerator onContinue={next} />}
          {current === "quiz" && <Quiz onContinue={next} />}
          {current === "promise" && <PromisePage onContinue={next} />}
          {current === "final" && <Final />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
