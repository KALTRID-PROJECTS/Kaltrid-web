import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function BrandEquation({ className }: { className?: string }) {
  const parts = [
    { word: "Calibrate", text: "Precision, alignment and optimisation." },
    { word: "Grid", text: "Structure and connected systems." },
  ];
  return (
    <div className={className}>
      <div className="grid grid-cols-1 items-stretch gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-[1fr_auto_1fr]">
        {parts.map((p, i) => (
          <div key={p.word} className="contents">
            {i === 1 && (
              <div className="grid place-items-center bg-black py-2 font-mono text-lg text-white/50 sm:px-4 sm:py-0 sm:text-xl md:px-5">+</div>
            )}
            <div className="bg-black p-6 md:p-8">
              <p className="text-lg font-medium uppercase tracking-[0.12em] text-white sm:text-xl md:text-2xl">{p.word}</p>
              <p className="mt-3 text-sm leading-[1.7] text-grey">{p.text}</p>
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
    <section className="relative border-t border-white/[0.07] py-20 sm:py-28 lg:py-36" aria-labelledby="about-title">
      <div className="container-k grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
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
            <div className="mt-7 max-w-2xl space-y-5 text-pretty text-[0.975rem] leading-[1.75] text-white/75 md:text-[1.0625rem]">
              <p>
                Kaltrid Technologies is built around a simple belief: technology should make business operations more
                effective, not more complicated.
              </p>
              <p>
                We approach every challenge by understanding the underlying problem, designing the right system and
                engineering a solution with purpose.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <BrandEquation className="mt-12" />
          </Reveal>
          <Reveal delay={0.15} className="mt-10">
            <Button href="/about" variant="secondary" icon="right">More about Kaltrid</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
