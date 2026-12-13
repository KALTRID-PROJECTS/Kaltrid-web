"use client";

import { motion, useReducedMotion } from "motion/react";
import { process } from "@/lib/content";
import { Rail, RailItem } from "@/components/ui/Rail";

export function ProcessTimeline() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="relative">
      {/* Mobile & tablet: swipeable stage cards */}
      <div className="lg:hidden">
        <Rail count={process.length} label="How we work" until="lg">
          {process.map((p) => (
            <RailItem key={p.index} until="lg">
              <article className="edge-light relative flex h-full min-h-[14.5rem] flex-col justify-between overflow-hidden border border-white/[0.09] bg-gradient-to-b from-graphite/80 to-black p-6">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-5 select-none text-[6.5rem] font-medium leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)]"
                >
                  {p.index}
                </span>
                <div className="relative flex items-center gap-3">
                  <span className="grid size-5 place-items-center rounded-full border border-white/40 bg-black">
                    <span className="size-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.85)]" />
                  </span>
                  <span className="font-mono text-[0.7rem] tracking-[0.16em] text-white/55">STAGE {p.index}</span>
                </div>
                <div className="relative mt-8">
                  <h3 className="text-2xl font-medium leading-snug tracking-[-0.02em] text-white">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">{p.text}</p>
                </div>
              </article>
            </RailItem>
          ))}
        </Rail>
      </div>

      {/* Desktop: animated 5-stage horizontal timeline */}
      <div className="relative hidden lg:block">
        <div aria-hidden className="absolute left-0 right-0 top-[11px] h-px bg-white/10">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 1.8, ease }}
            className="h-px origin-left bg-gradient-to-r from-white via-white/70 to-white/20"
          />
        </div>

        <ol className="grid grid-cols-5 gap-7 xl:gap-10">
          {process.map((p, i) => (
            <motion.li
              key={p.index}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.12 }}
              className="relative pt-14"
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
    </div>
  );
}
