"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  Loader2,
  Layers,
  Cpu,
  ShoppingBag,
  Rocket,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { EASE_OUT, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Dashed blueprint card shell inspired by Watermelon UI landing-01 card.tsx. */
function BlueprintCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "card card-interactive relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0e] p-6 sm:p-7",
        className
      )}
    >
      {/* Subtle blueprint arcs & crosshair */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-12 size-32 rounded-full border border-dashed border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -right-14 size-44 rounded-full border border-dashed border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/[0.03]"
      />
      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        {children}
      </div>
    </div>
  );
}

const BUILD_MODES = [
  {
    id: "web",
    label: "Web Platform",
    icon: Globe,
    stack: ["Next.js", "Tailwind CSS", "Edge CDN"],
    note: "Fast marketing sites, brand hubs, and B2B catalogs.",
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    icon: ShoppingBag,
    stack: ["Product Catalog", "WhatsApp Orders", "SEO Schema"],
    note: "Direct storefronts engineered for mobile buyers.",
  },
  {
    id: "app",
    label: "Custom App",
    icon: Layers,
    stack: ["React 19", "TypeScript", "API Routes"],
    note: "Client portals, dashboards, and internal tools.",
  },
  {
    id: "ai",
    label: "AI Workflow",
    icon: Cpu,
    stack: ["LLM Routing", "Webhooks", "Automation"],
    note: "Practical automation that trims manual work.",
  },
] as const;

const DELIVERABLE_TOGGLES = [
  { id: "edge", label: "Edge CDN hosting" },
  { id: "ssl", label: "Managed SSL setup" },
  { id: "wa", label: "WhatsApp lead routing" },
  { id: "schema", label: "Structured SEO schema" },
  { id: "code", label: "100% source handover" },
] as const;

type MorphState = "idle" | "building" | "live";

/**
 * Interactive playground bento inspired by Watermelon UI landing-01
 * (animated-bento, component-bento, morphing-button, switch-3, carousel-slider).
 */
export function InteractiveBento() {
  const [modeId, setModeId] = useState<(typeof BUILD_MODES)[number]["id"]>("web");
  const [morph, setMorph] = useState<MorphState>("idle");
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    edge: true,
    ssl: true,
    wa: true,
    schema: true,
    code: true,
  });
  const [slideIdx, setSlideIdx] = useState(0);

  const activeMode = BUILD_MODES.find((m) => m.id === modeId) ?? BUILD_MODES[0];
  const enabledCount = Object.values(toggles).filter(Boolean).length;
  const currentProject = PROJECTS[slideIdx];

  function handleMorphClick() {
    if (morph === "building") return;
    setMorph("building");
    window.setTimeout(() => {
      setMorph("live");
      window.setTimeout(() => setMorph("idle"), 2000);
    }, 900);
  }

  return (
    <section className="relative border-b border-white/[0.08] bg-[#070708] py-24 sm:py-28">
      <Container className="flex flex-col gap-12 sm:gap-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
              Crafted systems,{" "}
              <span className="hero-orange">built to feel alive.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              Try the interactive controls below to explore how we scope, ship, and hand over digital builds.
            </p>
          </div>
          <span className="text-xs font-medium tracking-wider text-white/40 uppercase">
            Interactive Lab
          </span>
        </div>

        <Stagger
          stagger={0.07}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Tile 1: Mode Switcher (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <BlueprintCard>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-accent-orange">
                  01 · Architecture Selector
                </span>
                <h3 className="text-xl font-semibold text-white">
                  Pick a build track
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {BUILD_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const active = mode.id === modeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setModeId(mode.id)}
                      className={cn(
                        "relative isolate inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                        active
                          ? "border-accent-orange/50 text-white"
                          : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="bento-mode-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-full bg-accent-orange/15"
                        />
                      )}
                      <Icon className="size-3.5" aria-hidden="true" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="rounded-2xl border border-white/[0.08] bg-black/45 p-5"
                >
                  <p className="text-sm leading-relaxed text-white/80">
                    {activeMode.note}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeMode.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </BlueprintCard>
          </StaggerItem>

          {/* Tile 2: Morphing Deploy Button (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <BlueprintCard>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-accent-blue">
                  02 · Release Flow
                </span>
                <h3 className="text-xl font-semibold text-white">
                  Preview a deploy transition
                </h3>
                <p className="text-xs leading-relaxed text-white/55">
                  Every project moves cleanly from scoped sprint to live edge release.
                </p>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-black/45 py-10 px-4">
                <motion.button
                  type="button"
                  layout
                  onClick={handleMorphClick}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className={cn(
                    "inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold transition-colors",
                    morph === "idle" && "bg-white text-black hover:bg-neutral-200",
                    morph === "building" && "bg-accent-blue/20 text-accent-blue border border-accent-blue/40",
                    morph === "live" && "bg-emerald-500 text-black"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {morph === "idle" && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Rocket className="size-4" aria-hidden="true" />
                        <span>Simulate Deploy</span>
                      </motion.span>
                    )}
                    {morph === "building" && (
                      <motion.span
                        key="building"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        <span>Deploying…</span>
                      </motion.span>
                    )}
                    {morph === "live" && (
                      <motion.span
                        key="live"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                        <span>Live on Edge</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </BlueprintCard>
          </StaggerItem>

          {/* Tile 3: Interactive Deliverable Switches (5 cols) */}
          <StaggerItem className="lg:col-span-5">
            <BlueprintCard>
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-accent-orange">
                    03 · Starter Build Checklist
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Included essentials
                  </h3>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/75 tabular-nums">
                  {enabledCount}/{DELIVERABLE_TOGGLES.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {DELIVERABLE_TOGGLES.map((item) => {
                  const checked = Boolean(toggles[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() =>
                        setToggles((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-white/[0.07] bg-black/40 px-4 py-2.5 text-left transition-colors hover:border-white/20"
                    >
                      <span
                        className={cn(
                          "text-sm transition-colors",
                          checked ? "text-white" : "text-white/45"
                        )}
                      >
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "relative flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
                          checked ? "bg-accent-orange" : "bg-white/15"
                        )}
                      >
                        <motion.span
                          layout
                          transition={{ type: "spring", stiffness: 500, damping: 32 }}
                          className={cn(
                            "size-4 rounded-full bg-white shadow-sm",
                            checked && "ml-auto"
                          )}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            </BlueprintCard>
          </StaggerItem>

          {/* Tile 4: Live Project Carousel (7 cols) */}
          <StaggerItem className="lg:col-span-7">
            <BlueprintCard>
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-accent-blue">
                    04 · Portfolio Reel
                  </span>
                  <h3 className="text-xl font-semibold text-white">
                    Browse our builds
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setSlideIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => setSlideIdx((i) => (i + 1) % PROJECTS.length)}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentProject.slug}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="flex flex-1 flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-black/45 p-6"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-accent-orange">
                        {currentProject.industry}
                      </span>
                      <span className="text-xs text-white/40 tabular-nums">
                        {String(slideIdx + 1).padStart(2, "0")} /{" "}
                        {String(PROJECTS.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h4 className="text-2xl font-semibold tracking-tight text-white">
                      {currentProject.name}
                    </h4>
                    <p className="text-sm leading-relaxed text-white/65">
                      {currentProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(currentProject.technology ?? []).slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/65"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/work/${currentProject.slug}`}
                      className="group inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-accent-orange"
                    >
                      <span>View case study</span>
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </BlueprintCard>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
