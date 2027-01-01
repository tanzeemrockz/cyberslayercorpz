"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { EASE_OUT } from "@/components/motion/reveal";
import { BrandLogo } from "@/components/shared/brand-logo";
import PillNav from "@/components/PillNav";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const activeHref = NAV_LINKS.find(
    (link) => pathname === link.href || pathname.startsWith(`${link.href}/`)
  )?.href ?? "";

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open
          ? "border-white/[0.08] bg-black/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
        <div className="flex w-fit items-center md:hidden">
          <BrandLogo />
        </div>

        <div className="hidden md:col-start-2 md:flex">
          <PillNav
            logo="/icon.svg"
            logoAlt="CyberSlayerCorpz home"
            logoHref="/"
            items={NAV_LINKS}
            activeHref={activeHref}
            linkComponent={Link}
            itemStyle="pill"
            hoverEffect="fill"
            indicator="dot"
            size="sm"
            surface="solid"
            barColor="#18181b"
            intro={false}
            collapse="never"
          />
        </div>

        <div className="flex items-center justify-end gap-2 md:col-start-3">
          <Button href="/contact" className="hidden !px-4 !py-2 md:inline-flex">
            Start a project
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>

          {/* Two-line burger that folds into a cross. */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/10 transition-colors hover:border-white/25 md:hidden"
          >
            <span
              className={cn(
                "block h-px w-4 origin-center bg-fg transition-transform duration-300",
                open && "translate-y-[3px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block h-px w-4 origin-center bg-fg transition-transform duration-300",
                open && "-translate-y-[3px] -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto bg-[#070708] md:hidden"
          >
            <div className="flex flex-col px-5 pt-2 pb-6">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.href === activeHref ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-white/[0.06] py-4 text-sm font-medium tracking-normal transition-colors hover:text-fg",
                    link.href === activeHref ? "text-fg" : "text-fg-muted"
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-fg/30 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
              ))}
              <Button
                href="/contact"
                className="mt-5 w-full"
                onClick={() => setOpen(false)}
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
