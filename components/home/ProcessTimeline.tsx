"use client";

import { motion, useReducedMotion } from "motion/react";
import { process } from "@/lib/content";

export function ProcessTimeline() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="relative">
      {/* Desktop rail */}
      <div aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-white/10 lg:block">
        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 1.8, ease }}
          className="h-px origin-left bg-gradient-to-r from-white via-white/70 to-white/20"
        />
      </div>
      {/* Mobile rail */}
      <div aria-hidden className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10 lg:hidden">
        <motion.div
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.6, ease }}
          className="h-full w-px origin-top bg-gradient-to-b from-white via-white/60 to-white/20"
        />
      </div>

      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-7 xl:gap-10">
        {process.map((p, i) => (
          <motion.li
            key={p.index}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.12 }}
            className="relative pl-12 lg:pl-0 lg:pt-14"
          >
            <span aria-hidden className="absolute left-0 top-0 grid size-[23px] place-items-center rounded-full border border-white/40 bg-black">
              <span className="size-[7px] rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
            </span>
            <p className="font-mono text-xs tracking-[0.14em] text-grey">{p.index}</p>
            <h3 className="mt-3 text-xl font-medium leading-snug tracking-[-0.018em] text-white">{p.title}</h3>
            <p className="mt-3 max-w-xs text-sm leading-[1.72] text-grey">{p.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
