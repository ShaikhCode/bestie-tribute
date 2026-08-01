"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
}

const VARIANT_STYLES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-bestie-primary text-white shadow-glass",
  secondary: "bg-white/70 text-bestie-text border border-bestie-primary/30",
  ghost: "bg-transparent text-bestie-text underline underline-offset-4",
};

export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.06, rotate: -1 }}
      whileTap={{ scale: 0.94, rotate: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 12 }}
      className={`px-7 py-3 rounded-full font-display font-semibold text-base sm:text-lg ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
