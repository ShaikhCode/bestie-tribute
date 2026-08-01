"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useKonami } from "@/hooks/useKonami";
import { useShake, requestShakePermission } from "@/hooks/useShake";
import { Toast } from "@/components/ui/Toast";
import { KEYBOARD_SHORTCUT_MESSAGES } from "@/constants/data";
import { useEffect, useRef } from "react";

const SECRET_BUTTON_CLICKS = 20;
const DEV_MODE_CLICKS = 10;

export function HiddenFeatures() {
  const [toast, setToast] = useState<string | null>(null);
  const [rainbowMode, setRainbowMode] = useState(false);
  const [devMode, setDevMode] = useState(false);
  const secretClicks = useRef(0);
  const logoClicks = useRef(0);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  // Konami code -> rainbow mode
  const triggerRainbow = useCallback(() => {
    setRainbowMode(true);
    showToast("🌈 RAINBOW MODE UNLOCKED 🐱");
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.5 } });
    setTimeout(() => setRainbowMode(false), 6000);
  }, [showToast]);
  useKonami(triggerRainbow);

  // Shake -> sticker explosion (mobile)
  const triggerShake = useCallback(() => {
    showToast("📱 Shake detected — sticker explosion! 🎊");
    confetti({ particleCount: 80, spread: 100, origin: { y: 0.4 } });
  }, [showToast]);
  useShake(triggerShake);

  // Keyboard shortcuts: B / H / M
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const key = e.key.toLowerCase();
      if (key in KEYBOARD_SHORTCUT_MESSAGES && !e.metaKey && !e.ctrlKey) {
        showToast(KEYBOARD_SHORTCUT_MESSAGES[key]);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showToast]);

  function handleSecretClick() {
    secretClicks.current += 1;
    if (secretClicks.current === SECRET_BUTTON_CLICKS) {
      showToast("Bro stop clicking 😂");
      secretClicks.current = 0;
    }
  }

  async function handleLogoClick() {
    logoClicks.current += 1;
    if (logoClicks.current === DEV_MODE_CLICKS) {
      setDevMode(true);
      showToast("Friendship Level = Infinity ✨");
      logoClicks.current = 0;
    }
    // Opportunistically ask for motion permission on mobile the first time
    if (logoClicks.current === 1) {
      await requestShakePermission();
    }
  }

  return (
    <>
      {/* Tiny logo, top-left — click 10x for dev mode */}
      <button
        onClick={handleLogoClick}
        className="fixed top-4 left-4 z-40 text-xl select-none opacity-70 hover:opacity-100 transition-opacity"
        aria-label="BestieVerse logo"
        title="BestieVerse"
      >
        🤍
      </button>

      {/* Secret button — click 20x */}
      <button
        onClick={handleSecretClick}
        className="fixed bottom-4 right-4 z-40 text-xl select-none opacity-40 hover:opacity-80 transition-opacity"
        aria-label="???"
      >
        🔘
      </button>

      {devMode && (
        <div className="fixed top-4 right-4 z-40 text-xs font-display font-bold bg-bestie-accent/80 rounded-full px-3 py-1 shadow-stamp">
          Friendship Level: ∞
        </div>
      )}

      <AnimatePresence>
        {rainbowMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.35 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 pointer-events-none"
            style={{
              background:
                "linear-gradient(120deg, red, orange, yellow, green, blue, indigo, violet)",
              backgroundSize: "400% 400%",
              mixBlendMode: "overlay",
              animation: "gradientShift 3s ease infinite",
            }}
          />
        )}
      </AnimatePresence>

      {rainbowMode && (
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 text-6xl"
        >
          🐱
        </motion.div>
      )}

      <Toast message={toast} />
    </>
  );
}
