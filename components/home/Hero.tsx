import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroSystem } from "./HeroSystem";
import { solutions } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36" aria-labelledby="hero-title">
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

      {/* Text FIRST on mobile & left on desktop; interactive system grid cleanly underneath on mobile & right on desktop */}
      <div className="container-k relative grid items-center gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="text-left lg:col-span-6">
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

          <p className="label-k fade-up mt-9 hidden items-center gap-3.5 sm:flex lg:mt-14" style={{ ["--d" as string]: "700ms" }}>
            <span className="h-px w-10 bg-white/30" /> Calibrated Flow
          </p>
        </div>

        <div className="fade-up relative lg:col-span-6" style={{ ["--d" as string]: "260ms" }}>
          <HeroSystem />
        </div>
      </div>

      {/* Capability index — desktop/tablet (mobile gets the photographic Solutions rail directly below) */}
      <nav aria-label="What we engineer" className="container-k relative mt-20 hidden md:block lg:mt-28">
        <ul className="grid grid-cols-2 gap-px border-y border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 xl:grid-cols-6">
          {solutions.map((s) => (
            <li key={s.slug} className="bg-black">
              <Link
                href={`/solutions/${s.slug}`}
                className="group flex h-full flex-col justify-between gap-3.5 px-4 py-5 transition-colors duration-500 hover:bg-white/[0.03] sm:px-6 sm:py-7"
              >
                <span className="label-k transition-colors group-hover:text-white">{s.index}</span>
                <span className="text-[0.875rem] font-medium leading-snug text-white/80 transition-colors group-hover:text-white sm:text-[0.9rem]">
                  {s.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="h-14 md:hidden" aria-hidden />
    </section>
  );
}
