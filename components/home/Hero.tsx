import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroSystem } from "./HeroSystem";
import { solutions } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-36" aria-labelledby="hero-title">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-65" />
        <div className="absolute -right-[10%] -top-[20%] h-[80vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.085),transparent)]" />
        <svg className="absolute left-0 top-[58%] h-[40vh] w-full opacity-55" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="arc" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 360 C 420 330, 900 260, 1440 40" fill="none" stroke="url(#arc)" strokeWidth="1" />
        </svg>
        <div className="noise" />
      </div>

      {/* Mobile: System stage at TOP, then consistently left-aligned editorial copy. Desktop: Copy LEFT, System RIGHT. */}
      <div className="container-k relative grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        {/* Interactive system animation — TOP on mobile, RIGHT on desktop */}
        <div className="fade-up relative order-first lg:order-last lg:col-span-6" style={{ ["--d" as string]: "140ms" }}>
          <HeroSystem />
        </div>

        {/* Editorial copy — cleanly left-aligned across every viewport */}
        <div className="order-last text-left lg:order-first lg:col-span-6">
          <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] py-1.5 pl-3 pr-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/75 sm:text-[0.6875rem]">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
              <span className="relative size-1.5 rounded-full bg-white" />
            </span>
            Digital systems for real businesses
          </p>

          <h1 id="hero-title" className="display-xl mt-6 text-white sm:mt-7 lg:mt-8">
            <span className="rise-line"><span style={{ ["--d" as string]: "80ms" }}>We Solve</span></span>
            <span className="rise-line"><span style={{ ["--d" as string]: "180ms" }}>Real Business</span></span>
            <span className="rise-line"><span className="text-silver" style={{ ["--d" as string]: "280ms" }}>Problems.</span></span>
          </h1>

          <p className="lead-k fade-up mt-6 max-w-[33rem] text-pretty lg:mt-7" style={{ ["--d" as string]: "420ms" }}>
            Every business has systems that slow it down. We identify the gaps, engineer the right technology and
            connect the operations that move your business forward.
          </p>

          <div className="fade-up mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center lg:mt-10" style={{ ["--d" as string]: "560ms" }}>
            <Magnetic>
              <Button href="/contact" size="lg">Let&apos;s Talk</Button>
            </Magnetic>
            <Button href="#approach" variant="secondary" size="lg" icon="none" className="max-sm:w-full">
              <span className="inline-flex items-center gap-2">
                <ArrowDown className="size-4" strokeWidth={1.5} aria-hidden />
                Explore Our Approach
              </span>
            </Button>
          </div>

          <p className="label-k fade-up mt-10 flex items-center gap-3.5 lg:mt-14" style={{ ["--d" as string]: "700ms" }}>
            <span className="h-px w-10 bg-white/30" /> Calibrated Flow
          </p>
        </div>
      </div>

      {/* Capability index */}
      <nav aria-label="What we engineer" className="container-k relative mt-16 sm:mt-20 lg:mt-28">
        <ul className="grid grid-cols-2 gap-px border-y border-white/[0.08] bg-white/[0.08] md:grid-cols-3 xl:grid-cols-6">
          {solutions.map((s) => (
            <li key={s.slug} className="bg-black">
              <Link
                href={`/solutions/${s.slug}`}
                className="group flex h-full flex-col justify-between gap-3.5 px-5 py-6 transition-colors duration-500 hover:bg-white/[0.03] sm:px-6 sm:py-7"
              >
                <span className="label-k transition-colors group-hover:text-white">{s.index}</span>
                <span className="text-[0.9rem] font-medium leading-snug text-white/80 transition-colors group-hover:text-white">
                  {s.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
