"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/components/motion/reveal";

const HANDLES = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
];

export function SelectedWord({
  children,
  delay = 0.25,
}: {
  children: React.ReactNode;
  delay?: number;
  label?: string;
}) {
  return (
    <motion.span
      initial={{ scale: 0.92, opacity: 0.6 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
      className="relative inline-block mx-1.5 px-3 py-0.5 rounded-md border border-accent-orange/45 bg-accent-orange/[0.08] text-white align-baseline"
    >
      {/* Corner designer handles popping in smoothly */}
      {HANDLES.map((pos, i) => (
        <motion.span
          key={pos}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 24,
            delay: delay + 0.1 + i * 0.04,
          }}
          className={`absolute size-2 rounded-[2px] border border-accent-orange bg-white shadow-[0_0_6px_rgba(239,107,57,0.45)] ${pos}`}
        />
      ))}

      {/* Selected word content */}
      <span className="relative z-10 inline-block font-semibold">
        {children}
      </span>
    </motion.span>
  );
}
