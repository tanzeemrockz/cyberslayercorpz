"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ShimmerTextProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Subtle metallic sheen sweep across accent display text (Kokonut UI style).
 */
export function ShimmerText({ children, className }: ShimmerTextProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      initial={{ backgroundPosition: "200% center" }}
      animate={{ backgroundPosition: "-200% center" }}
      transition={{
        repeat: Infinity,
        repeatDelay: 4,
        duration: 3.4,
        ease: "easeInOut",
      }}
      style={{
        backgroundSize: "220% auto",
      }}
      className={cn(
        "bg-[linear-gradient(105deg,#48a9ff_10%,#ffd29e_38%,#ffffff_50%,#ff8739_62%,#48a9ff_90%)] bg-clip-text text-transparent",
        className
      )}
    >
      {children}
    </motion.span>
  );
}
