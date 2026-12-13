"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { systemLayers, systemCapabilities } from "@/lib/content";
import { cn } from "@/lib/cn";

/** Interactive 5-layer architecture with capability mapping. */
export function SystemArchitecture() {
  const [active, setActive] = useState(systemLayers[0].id);
  const [highlight, setHighlight] = useState<string[] | null>(null);
  const lit = (id: string) => (highlight ? highlight.includes(id) : active === id);
  const layer = systemLayers.find((l) => l.id === active)!;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Stack */}
      <ol className="relative lg:col-span-7" aria-label="System architecture layers">
        {systemLayers.map((l, i) => {
          const on = lit(l.id);
          return (
            <li key={l.id} className="relative">
              <button
                type="button"
                onClick={() => setActive(l.id)}
                onMouseEnter={() => setActive(l.id)}
                onFocus={() => setActive(l.id)}
                aria-pressed={active === l.id}
                className={cn(
                  "group relative block w-full overflow-hidden border text-left transition-all duration-500 ease-[var(--ease-calibrated)]",
                  on
                    ? "border-white/45 bg-white/[0.05] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_20px_60px_-30px_rgba(255,255,255,0.35)]"
                    : "border-white/[0.09] bg-graphite/60 hover:border-white/25"
                )}
              >
                {on && <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />}
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex items-center gap-4">
                    <span className={cn("w-6 shrink-0 font-mono text-xs transition-colors", on ? "text-white" : "text-grey")}>{l.index}</span>
                    <span className={cn("flex-1 text-base font-medium leading-snug tracking-[-0.015em] transition-colors sm:text-lg", on ? "text-white" : "text-white/70")}>
                      {l.title}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "size-1.5 shrink-0 rounded-full transition-all duration-500 lg:hidden",
                        active === l.id ? "bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" : "bg-white/20"
                      )}
                    />
                  </div>
                  {/* Mobile: only the active layer expands */}
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-calibrated)] lg:grid-rows-[1fr] lg:opacity-100",
                      active === l.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-10 pt-3 text-sm leading-relaxed text-white/60 lg:hidden">{l.text}</p>
                      <ul className="flex flex-wrap gap-2 pl-10 pt-4">
                        {l.modules.map((m) => (
                          <li
                            key={m}
                            className={cn(
                              "rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors duration-500",
                              on ? "border-white/30 text-white/90" : "border-white/[0.08] text-white/45"
                            )}
                          >
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </button>
              {i < systemLayers.length - 1 && (
                <div aria-hidden className="relative mx-auto h-6 w-px md:h-10">
                  <svg className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 overflow-visible" viewBox="0 0 12 40" preserveAspectRatio="none">
                    <line x1="6" y1="0" x2="6" y2="40" stroke="#fff" strokeOpacity="0.4" strokeDasharray="2 4" className="animate-flow" />
                  </svg>
                  <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rotate-45 border-b border-r border-white/60" />
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Explanation + capabilities (desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="lg:sticky lg:top-32">
          <div className="min-h-[9.5rem] border-l border-white/20 pl-6" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="label-k">Layer {layer.index.slice(1)} of 5</p>
                <h3 className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-white">{layer.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-[1.72] text-grey">{layer.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-12">
            <p className="label-k mb-5">Capabilities across the system</p>
            <ul className="grid grid-cols-1 gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] xs:grid-cols-2">
              {systemCapabilities.map((c) => {
                const on = highlight === c.layers;
                return (
                  <li key={c.label} className="bg-black">
                    <button
                      type="button"
                      onMouseEnter={() => setHighlight(c.layers)}
                      onMouseLeave={() => setHighlight(null)}
                      onFocus={() => setHighlight(c.layers)}
                      onBlur={() => setHighlight(null)}
                      onClick={() => setHighlight((h) => (h === c.layers ? null : c.layers))}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm leading-snug transition-colors duration-300",
                        on ? "bg-white text-black" : "text-white/75 hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      {c.label}
                      <span className={cn("font-mono text-[0.625rem]", on ? "text-black/60" : "text-white/35")}>
                        {c.layers.map((id) => systemLayers.find((l) => l.id === id)!.index).join("·")}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs text-grey">Hover or tap a capability to see where it lives in the system.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
