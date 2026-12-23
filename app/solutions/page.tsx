import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CloudImage } from "@/components/media/CloudImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Custom digital platforms, business automation, commerce systems, AI-powered workflows, business management platforms and digital infrastructure.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />
      <PageHeader
        label="Solutions"
        title={
          <>
            Six disciplines. <span className="text-silver">One connected way of building.</span>
          </>
        }
        lead="We don't sell packaged templates. We study how your business operates, identify where systems fall short, and engineer the technology required to solve it."
      />

      <section className="py-20 md:py-28">
        <div className="container-k">
          <ol className="space-y-12 md:space-y-16">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Reveal className="edge-light group grid gap-8 border border-white/[0.08] bg-graphite/60 p-6 transition-colors duration-500 hover:border-white/25 md:grid-cols-12 md:p-10">
                  <div className="md:col-span-5">
                    <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-black">
                      <CloudImage
                        name={s.image}
                        sizes="(min-width:768px) 40vw, 100vw"
                        className="opacity-80 transition-transform duration-[1.1s] ease-[var(--ease-calibrated)] group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="label-k absolute left-5 top-5 text-white/85">{s.index}</span>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between md:col-span-7 md:pl-4">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/55"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h2 className="display-md mt-5 text-white">{s.title}</h2>
                      <p className="mt-4 max-w-xl leading-relaxed text-white/75">{s.lead}</p>
                      <ul className="mt-6 grid gap-2.5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                        {s.builds.slice(0, 4).map((b) => (
                          <li key={b.title} className="flex items-start gap-2.5 text-sm text-grey">
                            <span className="mt-2 h-px w-3 shrink-0 bg-white/40" />
                            <span>{b.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-6">
                      <Link
                        href={`/solutions/${s.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-white/80"
                      >
                        <span className="border-b border-white/30 pb-0.5 group-hover:border-white">
                          Explore {s.title}
                        </span>
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                      </Link>
                      <span className="label-k hidden sm:inline">{s.builds.length} capabilities</span>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
