"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { EASE_OUT } from "@/components/motion/reveal";

const FAQS = [
  {
    q: "How long does a typical build take?",
    a: "Standard bespoke web projects and business platforms are typically scoped, designed, and deployed in 1 to 2 weeks. Custom applications and complex platforms depend on feature depth, with milestone sprints defined clearly up front.",
  },
  {
    q: "What is your payment structure?",
    a: "Our starter package begins at ₹7,000 with a transparent 50% advance (₹3,500) to commence development, and the remaining 50% balance due upon your review and approved launch.",
  },
  {
    q: "Do I truly get 100% ownership of the code?",
    a: "Yes, absolutely. We hand over the complete Git repository, production build scripts, assets, and DNS configuration. You are never locked into proprietary subscriptions or agency silos.",
  },
  {
    q: "What stack do you build with?",
    a: "We specialize in modern, high-speed technologies: Next.js, React 19, TypeScript, Tailwind CSS, Node.js, and edge deployment platforms like Vercel and Cloudflare.",
  },
];

export function ClientFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-28 border-b border-white/[0.08] bg-[#070708]">
      <Container className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
        <div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed">
            Have a different question or specific technical requirement? Reach out directly and we&apos;ll help you sort it out.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.08]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.q} className="py-5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full items-center justify-between gap-4 py-1 text-left text-base sm:text-lg font-medium text-white transition-colors hover:text-accent-orange"
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-accent-orange/60 bg-accent-orange/15 text-accent-orange"
                        : "border-white/10 text-white/60 group-hover:border-white/25 group-hover:text-white"
                    }`}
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
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-relaxed text-white/65">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
