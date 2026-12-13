import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightGroup } from "@/components/ui/SpotlightGroup";
import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { Rail, RailItem } from "@/components/ui/Rail";
import { solutions } from "@/lib/content";

export function Engineer() {
  return (
    <section id="solutions" className="relative overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="engineer-title">
      <div className="container-k">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="04"
            label="What We Engineer"
            title={<span id="engineer-title">Six disciplines. One connected way of building.</span>}
            lead="Each discipline solves a different class of problem. Together, they form the systems that let a business operate as one."
            mobileLead={false}
          />
          <Reveal className="shrink-0">
            <Link href="/solutions" className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white">
              <span className="border-b border-white/25 pb-0.5 group-hover:border-white">All solutions</span>
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        {/* Mobile: photographic swipe cards */}
        <div className="mt-10 md:hidden">
          <Rail count={solutions.length} label="What we engineer">
            {solutions.map((s) => (
              <RailItem key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-white/[0.1] bg-graphite p-5"
                >
                  <div aria-hidden className="absolute inset-0">
                    <CloudImage name={s.image} sizes="80vw" className="opacity-75" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
                  </div>
                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-white/85 backdrop-blur-sm">
                      {s.index}
                    </span>
                    <span className="grid size-9 place-items-center rounded-full bg-white text-black">
                      <ArrowUpRight className="size-4" strokeWidth={1.75} />
                    </span>
                  </div>
                  <div className="relative">
                    <h3 className="text-[1.6rem] font-medium leading-[1.12] tracking-[-0.02em] text-white">{s.title}</h3>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/75">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RailItem>
            ))}
          </Rail>
        </div>

        <SpotlightGroup className="mt-16 max-md:hidden md:mt-20">
          <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s) => (
              <li key={s.slug} className="bg-black">
                <Link
                  href={`/solutions/${s.slug}`}
                  className="spotlight group relative flex h-full min-h-[16.5rem] flex-col justify-between overflow-hidden p-7 sm:min-h-[19rem] sm:p-8 lg:min-h-[22rem] lg:p-10"
                >
                  <div aria-hidden className="absolute inset-0 -z-10 opacity-20 transition-opacity duration-700 lg:opacity-0 lg:group-hover:opacity-40">
                    <CloudImage name={s.image} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/35" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.14em] text-grey">{s.index}</span>
                    <span className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="size-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="mt-10 sm:mt-14">
                    <h3 className="text-xl font-medium leading-snug tracking-[-0.018em] text-white sm:text-2xl">{s.title}</h3>
                    <p className="mt-3.5 max-w-sm text-[0.9375rem] leading-[1.7] text-grey transition-colors group-hover:text-white/75">{s.summary}</p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/55">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </SpotlightGroup>
      </div>
    </section>
  );
}
