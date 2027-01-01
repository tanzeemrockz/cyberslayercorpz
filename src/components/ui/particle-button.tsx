"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Particle = {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
};

const COLORS = ["#ffffff", "#ff8739", "#48a9ff", "#ffd29e"];

type ParticleButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
};

/**
 * Tactile action button with a crisp micro-particle burst on click (Kokonut UI style).
 */
export function ParticleButton({
  children,
  type = "button",
  disabled = false,
  onClick,
  className,
}: ParticleButtonProps) {
  const reduceMotion = useReducedMotion();
  const [particles, setParticles] = useState<Particle[]>([]);

  function triggerBurst() {
    if (reduceMotion || disabled) return;
    const batch = Date.now();
    const next: Particle[] = Array.from({ length: 12 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
      const dist = 34 + Math.random() * 28;
      return {
        id: batch + i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        color: COLORS[i % COLORS.length],
        size: 3 + Math.random() * 3,
      };
    });
    setParticles(next);
    window.setTimeout(() => setParticles([]), 650);
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={() => {
        triggerBurst();
        onClick?.();
      }}
      className={cn(
        "relative inline-flex min-h-[44px] items-center justify-center gap-2 overflow-visible rounded-full bg-fg px-6 py-3 text-sm font-medium text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-white active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden="true"
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          />
        ))}
      </AnimatePresence>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}
