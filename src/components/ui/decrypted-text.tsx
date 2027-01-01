"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-_";

type DecryptedTextProps = {
  text: string;
  className?: string;
  /** Interval in ms between scramble frames. */
  speed?: number;
};

/**
 * Scramble-to-resolve text reveal on hover or mount (React Bits style).
 * Renders the real text verbatim immediately under prefers-reduced-motion.
 */
export function DecryptedText({
  text,
  className,
  speed = 32,
}: DecryptedTextProps) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (reduceMotion) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let revealed = 0;
    timerRef.current = window.setInterval(() => {
      revealed += 0.55;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·") return char;
          if (idx < revealed) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDisplay(next);

      if (revealed >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, speed);
  }, [reduceMotion, speed, text]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <span
      onPointerEnter={runScramble}
      className={cn("inline-block", className)}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
