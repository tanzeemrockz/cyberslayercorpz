"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE_OUT } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type SplitAccordionItem = {
  id: string;
  question: string;
  answer: string;
};

/**
 * Split-card accordion (Watermelon UI style).
 * Opening an item physically separates it from neighbors with spring elevation,
 * accent border, and rotating toggle icon.
 */
export function CardSplitAccordion({
  items,
  defaultOpenIndex = 0,
  className,
}: {
  items: SplitAccordionItem[];
  defaultOpenIndex?: number | null;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className={cn("flex flex-col", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const isFirst = idx === 0;
        const isLast = idx === items.length - 1;
        const panelId = `split-accordion-panel-${item.id}`;

        return (
          <motion.div
            key={item.id}
            layout
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className={cn(
              "overflow-hidden border transition-colors duration-300",
              isOpen
                ? "my-3 rounded-2xl border-accent-orange/40 bg-[#101015] shadow-[0_14px_40px_-20px_rgba(239,107,57,0.35)]"
                : "border-white/[0.08] bg-[#0b0b0f] hover:border-white/20",
              !isOpen && isFirst && "rounded-t-2xl",
              !isOpen && isLast && "rounded-b-2xl",
              !isOpen && idx > 0 && openIndex !== idx - 1 && "-mt-px"
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span
                className={cn(
                  "text-base font-medium transition-colors sm:text-lg",
                  isOpen ? "text-white" : "text-white/85 group-hover:text-white"
                )}
              >
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isOpen
                    ? "border-accent-orange/60 bg-accent-orange/15 text-accent-orange"
                    : "border-white/10 text-white/60 group-hover:border-white/25 group-hover:text-white"
                )}
              >
                <Plus className="size-4" aria-hidden="true" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 pr-12 text-sm leading-relaxed text-white/65 sm:px-6">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
