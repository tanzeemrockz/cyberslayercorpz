"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin top scroll progress bar driven by document scroll position.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[linear-gradient(90deg,#1996eb,#ef6b39,#d1c9a3)]"
    />
  );
}
