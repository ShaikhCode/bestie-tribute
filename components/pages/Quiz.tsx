"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { QUIZ_QUESTIONS } from "@/constants/data";

interface QuizProps {
  onContinue: () => void;
}

export function Quiz({ onContinue }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const finished = step >= QUIZ_QUESTIONS.length;

  function answer(choice: string) {
    setAnswers((prev) => [...prev, choice]);
    setStep((s) => s + 1);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      <GlassCard className="max-w-md w-full">
        <h2 className="font-display text-2xl font-bold mb-6">The Bestie Quiz 🧠</h2>

        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-body font-semibold text-lg mb-5">{QUIZ_QUESTIONS[step].question}</p>
              <div className="flex flex-col gap-3">
                {QUIZ_QUESTIONS[step].answers.map((a) => (
                  <Button key={a} variant="secondary" onClick={() => answer(a)}>
                    {a}
                  </Button>
                ))}
              </div>
              <p className="mt-4 font-body text-xs text-bestie-text/50">
                Question {step + 1} of {QUIZ_QUESTIONS.length}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              <p className="text-4xl">🏆</p>
              <p className="font-display font-bold text-lg">
                Result: it&apos;s you. It was always you.
              </p>
              <Button onClick={onContinue}>Continue →</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </div>
  );
}
