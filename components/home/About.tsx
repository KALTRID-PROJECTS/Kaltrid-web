import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function BrandEquation({ className }: { className?: string }) {
  const parts = [
    { word: "Calibrate", short: "Precision", text: "Precision, alignment and optimisation." },
    { word: "Grid", short: "Structure", text: "Structure and connected systems." },
  ];
  return (
    <div className={className}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
        {parts.map((p, i) => (
          <div key={p.word} className="contents">
            {i === 1 && (
              <div className="grid place-items-center bg-black px-3 font-mono text-lg text-white/50 sm:px-4 sm:text-xl md:px-5">+</div>
            )}
            <div className="min-w-0 bg-black p-3.5 sm:p-6 md:p-8">
              <p className="text-sm font-medium uppercase tracking-[0.1em] text-white xs:text-base sm:text-xl sm:tracking-[0.12em] md:text-2xl">{p.word}</p>
              <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/45 sm:hidden">{p.short}</p>
              <p className="mt-3 text-sm leading-[1.7] text-grey max-sm:hidden">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="edge-light border-x border-b border-white/[0.08] bg-graphite p-6 md:p-8">
        <p className="label-k">= Kaltrid</p>
        <p className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-silver md:text-3xl">Calibrated Flow.</p>
        <p className="mt-3 max-w-md text-sm leading-[1.7] text-grey">
          The seamless relationship between people, processes and technology.
        </p>
      </div>
    </div>
  );
}

export function AboutPreview() {
  return (
    <section className="relative overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="about-title">
      <div className="container-k grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative order-last lg:order-first lg:col-span-5">
          <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-graphite sm:aspect-[4/3] lg:aspect-[4/5]">
            <CloudImage name="facade" sizes="(min-width:1024px) 40vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <p className="label-k absolute bottom-6 left-6 text-white/80">Precision · Structure · Purpose</p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="label-k flex items-center gap-3">
              <span className="text-white/90">09</span>
              <span className="h-px w-8 bg-white/25" />
              About Kaltrid
            </p>
            <h2 id="about-title" className="display-lg mt-5 text-balance text-white">
              Precision in thinking. Structure in execution.
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-pretty text-[0.975rem] leading-[1.75] text-white/75 md:mt-7 md:text-[1.0625rem]">
              <p>
                Kaltrid Technologies is built around a simple belief: technology should make business operations more
                effective, not more complicated.
              </p>
              <p className="max-md:hidden">
                We approach every challenge by understanding the underlying problem, designing the right system and
                engineering a solution with purpose.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <BrandEquation className="mt-9 md:mt-12" />
          </Reveal>
          <Reveal delay={0.15} className="mt-8 md:mt-10">
            <Button href="/about" variant="secondary" icon="right">More about Kaltrid</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
