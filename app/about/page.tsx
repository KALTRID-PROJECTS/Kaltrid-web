import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrandEquation } from "@/components/home/About";
import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { LogoFull } from "@/components/brand/Logo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Kaltrid Technologies — Leadership & Philosophy",
  description:
    "Led by CEO Muhammed Siyad and CTO Muhammed Rashid, Kaltrid Technologies engineers custom software, automation, commerce and AI systems across Kottakkal, Calicut, Kerala, UAE, the GCC and the USA.",
  keywords: [
    "Kaltrid Technologies",
    "Muhammed Siyad CEO",
    "Muhammed Rashid CTO",
    "Calibrated Flow",
    "custom software engineering Kerala UAE GCC USA",
  ],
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
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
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

      {/* Leadership */}
      <section id="leadership" className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k">
          <Reveal>
            <p className="label-k">Leadership</p>
            <h2 className="display-md mt-4 max-w-2xl text-white">
              Strategy and engineering, led directly by the founders.
            </h2>
          </Reveal>

          <ul className="mt-14 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {site.leadership.map((leader, idx) => (
              <li key={leader.id} id={leader.id} className="bg-black p-8 md:p-10">
                <Reveal delay={idx * 0.08}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                      {leader.shortRole}
                    </span>
                    <span className="font-mono text-xs text-grey">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                    {leader.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-grey">
                    {leader.role}
                  </p>
                  <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.72] text-white/75">{leader.bio}</p>
                  <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
                    {leader.expertise.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/55"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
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
