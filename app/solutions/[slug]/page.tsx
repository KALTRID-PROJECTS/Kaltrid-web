import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CloudImage } from "@/components/media/CloudImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { getSolution, solutions } from "@/lib/content";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.seo.title,
    description: solution.seo.description,
    keywords: [...solution.tags, ...solution.stack, solution.title, "Kaltrid Technologies", "Kerala", "UAE", "GCC", "USA"],
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.seo.title} — Kaltrid Technologies`,
      description: solution.seo.description,
      url: `/solutions/${solution.slug}`,
    },
  };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const idx = solutions.findIndex((s) => s.slug === solution.slug);
  const next = solutions[(idx + 1) % solutions.length];

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(solution),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: solution.title, path: `/solutions/${solution.slug}` },
          ]),
        ]}
      />
      <section className="relative overflow-hidden border-b border-white/[0.07] pb-16 pt-28 md:pb-24 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="noise" />
        </div>
        <div className="container-k relative">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-grey transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} /> All solutions
          </Link>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label-k flex items-center gap-3">
                <span className="text-white/90">{solution.index}</span>
                <span className="h-px w-8 bg-white/30" />
                Solution
              </p>
              <h1 className="display-xl mt-6 text-balance text-white">{solution.title}</h1>
              <p className="lead-k mt-7 max-w-2xl text-pretty">{solution.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={`/contact?requirement=${encodeURIComponent(solution.title)}`} size="lg">
                  Discuss this system
                </Button>
                <Button href="/our-system" variant="secondary" size="lg" icon="right">
                  See how it connects
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.09] bg-graphite">
                <CloudImage name={solution.image} priority sizes="(min-width:1024px) 40vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signals */}
      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-k">When you need this</p>
            <h2 className="display-md mt-4 text-white">Signs this is slowing you down.</h2>
          </div>
          <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:col-span-8">
            {solution.signals.map((sig, i) => (
              <li key={sig} className="bg-black p-7 md:p-8">
                <Reveal delay={i * 0.05}>
                  <span className="font-mono text-xs text-grey">0{i + 1}</span>
                  <p className="mt-5 text-lg leading-snug tracking-[-0.015em] text-white/90">{sig}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What we build */}
      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-k">What we engineer</p>
            <h2 className="display-md mt-4 text-white">Systems built around the requirement.</h2>
          </div>
          <ol className="lg:col-span-8">
            {solution.builds.map((b, i) => (
              <li key={b.title} className="border-t border-white/[0.08] py-7 last:border-b">
                <Reveal delay={i * 0.04} className="grid gap-3 sm:grid-cols-[3.5rem_1fr]">
                  <span className="font-mono text-xs text-grey pt-1">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-white">{b.title}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-grey">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Approach & Technical foundation */}
      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-k">How we approach it</p>
            <ol className="mt-8 space-y-5">
              {solution.approach.map((step, i) => (
                <li key={step} className="flex items-start gap-4 border-l border-white/20 pl-5">
                  <span className="font-mono text-xs text-grey pt-1">0{i + 1}</span>
                  <p className="text-lg text-white/90">{step}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5">
            <p className="label-k">Typical technical foundation</p>
            <p className="mt-4 text-sm leading-relaxed text-grey">
              We select technologies for durability, clarity and fit with your existing stack.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {solution.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/[0.02] px-3.5 py-1.5 font-mono text-xs text-white/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Next discipline */}
      <section className="border-b border-white/[0.07] py-14">
        <div className="container-k">
          <Link
            href={`/solutions/${next.slug}`}
            className="group flex flex-col justify-between gap-6 border border-white/[0.08] bg-graphite/60 p-8 transition-colors duration-500 hover:border-white/30 sm:flex-row sm:items-center md:p-10"
          >
            <div>
              <p className="label-k">Next discipline · {next.index}</p>
              <p className="display-md mt-3 text-white">{next.title}</p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
              <ArrowUpRight className="size-5" strokeWidth={1.5} />
            </span>
          </Link>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
