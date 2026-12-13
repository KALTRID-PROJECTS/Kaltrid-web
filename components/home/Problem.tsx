import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Rail, RailItem } from "@/components/ui/Rail";
import { SystemShift } from "./SystemShift";
import { problems } from "@/lib/content";

export function Problem() {
  return (
    <section id="problem" className="relative overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="problem-title">
      <div className="container-k grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index="02"
              label="The Real Problem"
              title={<span id="problem-title">Your business shouldn&apos;t have to work around disconnected systems.</span>}
              lead="Most operational friction isn't caused by people. It's caused by tools that were never designed to work together — and the manual effort needed to hold them in place."
              size="md"
              mobileLead={false}
            />
            <Reveal delay={0.1} className="mt-10 lg:mt-12">
              <SystemShift />
            </Reveal>
          </div>
        </div>

        {/* Mobile: swipeable symptom cards */}
        <div className="min-w-0 md:hidden">
          <p className="label-k mb-5">Sound familiar?</p>
          <Rail count={problems.length} label="Common operational problems">
            {problems.map((p, i) => (
              <RailItem key={p.title}>
                <article className="flex h-full min-h-[13.5rem] flex-col justify-between border border-white/[0.09] bg-graphite/50 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.7rem] tracking-[0.14em] text-white/45">P.{String(i + 1).padStart(2, "0")}</span>
                    <span className="size-1.5 rounded-full bg-white/50" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium leading-snug text-white">{p.title}</h3>
                    <p className="mt-4 border-t border-white/[0.08] pt-4 font-mono text-[0.7rem] leading-relaxed text-white/50">
                      “{p.symptom.replace(/[“”]/g, "")}”
                    </p>
                  </div>
                </article>
              </RailItem>
            ))}
          </Rail>
        </div>

        {/* Tablet & desktop: editorial list */}
        <ol className="min-w-0 max-md:hidden lg:col-span-7 lg:pl-4">
          {problems.map((p, i) => (
            <li key={p.title} className="group relative border-t border-white/[0.08] last:border-b">
              <Reveal delay={i * 0.04} className="grid gap-5 py-8 sm:grid-cols-[4.5rem_1fr] md:py-10">
                <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-white transition-all duration-700 ease-[var(--ease-calibrated)] group-hover:w-full" />
                <span className="label-k pt-1.5 text-white/60">P.{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-medium leading-snug tracking-[-0.015em] text-white md:text-[1.375rem]">{p.title}</h3>
                  <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.7] text-grey">{p.text}</p>
                  <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-white/55">
                    <span className="uppercase tracking-[0.16em] text-white/35">Symptom</span>
                    <span className="h-px w-5 bg-white/20" />
                    <span>{p.symptom}</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
