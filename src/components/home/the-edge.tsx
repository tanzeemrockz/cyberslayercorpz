"use client";

import { CheckCircle2, Zap, Lock, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const EDGES = [
  {
    icon: Users,
    title: "Direct Founder Engineering",
    description: "Talk directly to the people building your project.",
  },
  {
    icon: Zap,
    title: "Page Performance",
    description: "We optimize images, page assets, and hosting for mobile and desktop.",
  },
  {
    icon: Lock,
    title: "100% Client Code & IP Ownership",
    description: "You receive the source code, repository, deployment scripts, and domain access.",
  },
  {
    icon: CheckCircle2,
    title: "Transparent Fixed Milestones",
    description: "We agree on milestones and pricing up front. The starter package is ₹7,000 with a 50% advance.",
  },
];

export function TheCyberSlayerEdge() {
  return (
    <section className="relative py-28 border-b border-white/[0.08] bg-[#070708]">
      <Container className="flex flex-col gap-14 sm:gap-18">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white">
            Working with CSC
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/60">
            Know who you’re working with, what’s included, and when each milestone is due.
          </p>
        </div>

        <Stagger stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EDGES.map((edge) => {
            const Icon = edge.icon;
            return (
              <StaggerItem key={edge.title} className="h-full">
                <div className="card card-interactive group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0c10] p-6 transition-all duration-300 hover:border-white/25 hover:bg-[#111116] hover:-translate-y-1">
                  <div>
                    <div className="size-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-accent-orange mb-5 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">
                      {edge.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                      {edge.description}
                    </p>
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
