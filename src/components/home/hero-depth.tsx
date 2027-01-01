"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Subtle scroll-linked depth wrapper for the hero copy block.
 * Shifts gently upward and fades as the user scrolls past the fold.
 */
export function HeroDepth({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <div ref={ref} className="w-full flex flex-1 flex-col items-center justify-center">
      <motion.div
        style={{ y, opacity }}
        className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-5 pt-28 pb-8 text-center sm:px-8 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
