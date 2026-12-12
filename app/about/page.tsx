import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrandEquation } from "@/components/home/About";
import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { LogoFull } from "@/components/brand/Logo";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kaltrid Technologies — Calibrated Flow. Technology engineered with precision, structure and purpose around the real problems businesses face.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    index: "01",
    title: "Problem before software",
    text: "We don't start with a framework or a feature list. We start with how your business works today and what is costing it time, clarity or money.",
  },
  {
    index: "02",
    title: "Structure over complexity",
    text: "Good engineering removes moving parts. We design clean data models, clear interfaces and predictable systems that teams can actually use.",
  },
  {
    index: "03",
    title: "Honesty in communication",
    text: "We are a new brand and we establish credibility through the clarity of our thinking and the quality of our engineering — never inflated claims.",
  },
  {
    index: "04",
    title: "Built to evolve",
    text: "Businesses change. We engineer modular systems with clean foundations so new integrations, workflows and capabilities can be added without starting over.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About Kaltrid"
        title={
          <>
            Precision in thinking. <span className="text-silver">Structure in execution.</span>
          </>
        }
        lead="We don't build technology for the sake of technology. We engineer systems around the problems businesses actually face."
      />

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label-k">Who we are</p>
              <h2 className="display-md mt-5 text-white">
                We don&apos;t add more complexity to business. We engineer systems that make it work better.
              </h2>
              <div className="mt-8 space-y-5 text-pretty leading-relaxed text-white/75 md:text-lg">
                <p>
                  Kaltrid Technologies is built around a simple belief: technology should make business operations more
                  effective, not more complicated.
                </p>
                <p>
                  Too many businesses run on disconnected tools, manual workarounds and software chosen before the real
                  operational problem was understood. Our work begins by studying how an organisation actually operates
                  — then engineering the digital platforms, automations, commerce workflows and infrastructure required
                  to make it flow cleanly.
                </p>
                <p>
                  Every system we design is grounded in clarity: clean architecture, disciplined interface design and
                  dependable engineering that grows alongside the business.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal className="relative aspect-[4/5] overflow-hidden border border-white/[0.08] bg-graphite">
              <CloudImage name="corner" sizes="(min-width:1024px) 40vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              <div className="absolute bottom-7 left-7">
                <LogoFull className="w-[120px]" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label-k">Brand meaning</p>
              <h2 className="display-md mt-5 text-white">CALIBRATE + GRID</h2>
              <p className="mt-5 leading-relaxed text-grey">
                Our name expresses the two halves of dependable engineering: calibrating every detail to the exact
                operational requirement, and structuring it into a connected grid that holds together under real use.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <BrandEquation />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-k">
          <p className="label-k">How we think</p>
          <h2 className="display-md mt-4 max-w-2xl text-white">Principles that govern every system we engineer.</h2>
          <ul className="mt-14 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.index} className="bg-black p-8 md:p-10">
                <Reveal delay={i * 0.05}>
                  <span className="font-mono text-xs text-grey">{v.index}</span>
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] text-white">{v.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-grey">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
