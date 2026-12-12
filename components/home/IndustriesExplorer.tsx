"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { industries, type Industry } from "@/lib/content";
import { CloudImage } from "@/components/media/CloudImage";
import { cn } from "@/lib/cn";

export function IndustriesExplorer() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ul className="lg:col-span-5" aria-label="Industries">
        {industries.map((ind, i) => {
          const isActive = i === active;
          return (
            <li key={ind.slug} className="border-t border-white/[0.08] last:border-b">
              <button
                type="button"
                id={`ind-tab-${ind.slug}`}
                aria-expanded={isActive}
                onClick={() => setActive(isActive && typeof window !== "undefined" && window.innerWidth < 1024 ? -1 : i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse" && window.innerWidth >= 1024) setActive(i);
                }}
                className="group flex w-full items-center gap-5 py-4.5 text-left md:py-5"
              >
                <span className={cn("w-6 font-mono text-xs transition-colors", isActive ? "text-white" : "text-grey")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 text-base font-medium leading-snug tracking-[-0.015em] transition-all duration-500 sm:text-lg md:text-[1.1875rem]",
                    isActive ? "translate-x-1 text-white" : "text-white/50 group-hover:text-white/85"
                  )}
                >
                  {ind.name}
                </span>
                <span className={cn("hidden h-px bg-white transition-all duration-700 lg:block", isActive ? "w-10" : "w-0")} />
                <Plus
                  aria-hidden
                  className={cn("size-4 text-white/60 transition-transform duration-500 lg:hidden", isActive && "rotate-45")}
                  strokeWidth={1.5}
                />
              </button>
              {/* Mobile accordion panel — includes the industry's themed monochrome photo */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden lg:hidden"
                  >
                    <div className="pb-8 pt-1">
                      <div className="relative mb-5 aspect-[16/9] overflow-hidden border border-white/[0.09] bg-graphite">
                        <CloudImage name={ind.image} sizes="100vw" className="opacity-85" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                        <span className="label-k absolute left-4 top-3.5 text-white/85">
                          Industry / {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <IndustryDetail industry={ind} compact />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Desktop panel */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-32">
          {current && (
            <div
              id={`ind-panel-${current.slug}`}
              aria-live="polite"
              className="edge-light relative overflow-hidden border border-white/[0.09] bg-graphite"
            >
              <div className="relative h-60 overflow-hidden xl:h-72">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <CloudImage name={current.image} sizes="(min-width:1024px) 55vw, 100vw" className="opacity-85" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/35 to-black/20" />
                <p className="label-k absolute left-8 top-7 text-white/90">Industry / {String(active + 1).padStart(2, "0")}</p>
              </div>
              <div className="p-8 pt-6 xl:p-11 xl:pt-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="text-2xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-3xl">{current.name}</h3>
                    <IndustryDetail industry={current} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function IndustryDetail({ industry, compact }: { industry: Industry; compact?: boolean }) {
  return (
    <div>
      <p className={cn("leading-[1.72] text-white/70", compact ? "text-[0.9375rem]" : "mt-3.5 max-w-xl text-[0.95rem]")}>
        {industry.intro}
      </p>
      <div className={cn("grid gap-8 border-t border-white/[0.08] sm:grid-cols-2 sm:gap-10", compact ? "mt-6 pt-6" : "mt-8 pt-8")}>
        <div>
          <p className="label-k mb-4 text-white/60">Typical challenges</p>
          <ul className="space-y-3.5">
            {industry.challenges.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm leading-[1.65] text-white/75">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/40" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-k mb-4 text-white/60">Possible systems</p>
          <ul className="space-y-3.5">
            {industry.systems.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm leading-[1.65] text-white">
                <span className="mt-[0.65rem] h-px w-3.5 shrink-0 bg-white/80" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Link
        href={`/industries#${industry.slug}`}
        className="group mt-8 inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
      >
        <span className="border-b border-white/25 pb-0.5 group-hover:border-white">Explore {industry.name}</span>
        <ArrowUpRight className="size-4" strokeWidth={1.5} />
      </Link>
    </div>
  );
}
