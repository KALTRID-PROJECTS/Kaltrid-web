"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { ScanSearch, Layers3, Waypoints } from "lucide-react";
import { thinking } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Rail, RailItem } from "@/components/ui/Rail";

const icons = [ScanSearch, Layers3, Waypoints];

export function Thinking() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" className="relative overflow-hidden border-t border-white/[0.07] py-20 sm:py-28 lg:py-36" aria-labelledby="thinking-title">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[60%] w-[80%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_70%)]" />
      <div className="container-k relative">
        <SectionHeader
          index="03"
          label="Our Thinking"
          title={<span id="thinking-title">Understand the problem before engineering the solution.</span>}
          lead="We begin with how your business actually works. Then we identify what needs to change, what needs to connect and what should be automated."
          mobileLead={false}
        />

        {/* Mobile: three swipeable method cards */}
        <div className="mt-10 md:hidden">
          <Rail count={thinking.length} label="Our method">
            {thinking.map((t, i) => {
              const Icon = icons[i];
              return (
                <RailItem key={t.index}>
                  <article className="edge-light relative flex h-full min-h-[19rem] flex-col justify-between overflow-hidden border border-white/[0.09] bg-gradient-to-b from-graphite to-black p-6">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-3 -top-6 select-none text-[9rem] font-medium leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)]"
                    >
                      {t.index}
                    </span>
                    <span className="relative grid size-11 place-items-center rounded-full border border-white/20 bg-black/60">
                      <Icon className="size-[1.15rem] text-white" strokeWidth={1.4} />
                    </span>
                    <div className="relative">
                      <p className="font-mono text-[0.7rem] tracking-[0.16em] text-white/45">STEP {t.index}</p>
                      <h3 className="mt-2 text-[1.75rem] font-medium leading-tight tracking-[-0.02em] text-white">{t.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">{t.text.split(" — ")[0].split(". ")[0].replace(/\.$/, "")}.</p>
                    </div>
                  </article>
                </RailItem>
              );
            })}
          </Rail>
        </div>

        <div ref={ref} className="relative mt-16 max-md:hidden md:mt-24">
          {/* progress rail */}
          <div aria-hidden className="absolute left-0 right-0 top-0 hidden h-px bg-white/10 md:block">
            <motion.div style={{ scaleX: reduce ? 1 : scaleX }} className="h-px origin-left bg-gradient-to-r from-white/30 via-white to-white/30" />
          </div>
          <div aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-white/10 md:hidden">
            <motion.div style={{ scaleY: reduce ? 1 : scrollYProgress }} className="h-full w-px origin-top bg-white" />
          </div>

          <ol className="grid gap-12 pl-8 md:grid-cols-3 md:gap-12 md:pl-0 lg:gap-16">
            {thinking.map((t, i) => (
              <Step key={t.index} step={t} i={i} progress={scrollYProgress} reduce={!!reduce} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  i,
  progress,
  reduce,
}: {
  step: (typeof thinking)[number];
  i: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = i / 3;
  const opacity = useTransform(progress, [start - 0.05, start + 0.12], [0.3, 1]);
  const y = useTransform(progress, [start - 0.05, start + 0.12], [24, 0]);
  return (
    <motion.li style={reduce ? undefined : { opacity, y }} className="relative md:pt-12">
      <span aria-hidden className="absolute -left-8 top-1.5 size-2 -translate-x-[3.5px] rounded-full border border-white bg-black md:-top-[4.5px] md:left-0 md:translate-x-0" />
      <p className="font-mono text-xs tracking-[0.16em] text-grey">{step.index} —</p>
      <h3 className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-[1.75rem]">{step.title}</h3>
      <p className="mt-4 max-w-sm text-[0.95rem] leading-[1.72] text-grey">{step.text}</p>
      <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
        {step.points.map((p) => (
          <li key={p} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-white/65">
            <span className="h-px w-3.5 bg-white/40" />
            {p}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}
