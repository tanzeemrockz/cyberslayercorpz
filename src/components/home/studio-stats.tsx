"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { FolderGit2, Layers, ShieldCheck, IndianRupee } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PROJECTS } from "@/data/projects";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

type StatItem = {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  icon: typeof FolderGit2;
};

const REAL_STATS: StatItem[] = [
  {
    id: "projects",
    target: PROJECTS.length,
    label: "Showcase Builds",
    detail: "Real projects in our portfolio directory",
    icon: FolderGit2,
  },
  {
    id: "sprints",
    target: 4,
    label: "Delivery Sprints",
    detail: "Structured scope to production handover",
    icon: Layers,
  },
  {
    id: "ownership",
    target: 100,
    suffix: "%",
    label: "Client Ownership",
    detail: "Full code, domain DNS, and credentials",
    icon: ShieldCheck,
  },
  {
    id: "starter",
    target: 7,
    prefix: "₹",
    suffix: "K",
    label: "Starter Build",
    detail: "Transparent flat starting package",
    icon: IndianRupee,
  },
];

function CountingNumber({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView) return;

    if (reduceMotion) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        el.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [isInView, prefix, reduceMotion, suffix, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {reduceMotion ? target : 0}
      {suffix}
    </span>
  );
}

/**
 * Studio stats band inspired by Watermelon UI landing-01 stats.tsx,
 * populated exclusively with real CyberSlayerCorpz figures.
 */
export function StudioStats() {
  return (
    <section className="border-b border-white/[0.08] bg-[#070708] py-16 sm:py-20">
      <Container>
        <Stagger
          stagger={0.07}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4"
        >
          {REAL_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <StaggerItem key={stat.id}>
                <div className="group relative flex h-full flex-col justify-between gap-6 bg-[#0b0b0e] p-7 transition-colors duration-300 hover:bg-[#101015]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-orange transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium tracking-wider text-white/35 uppercase">
                      Studio
                    </span>
                  </div>

                  <div>
                    <div className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                      <CountingNumber
                        target={stat.target}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="mt-2 text-sm font-medium text-white/90">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-white/50">{stat.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
