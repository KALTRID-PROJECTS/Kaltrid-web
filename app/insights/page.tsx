import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CloudImage } from "@/components/media/CloudImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { insights } from "@/lib/insights";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights & Architecture Guides",
  description:
    "In-depth technical guides and operational frameworks by Kaltrid Technologies on business automation, connected commerce, practical AI workflows and systems architecture.",
  keywords: [
    "systems architecture guides",
    "business automation blueprint",
    "connected commerce engineering",
    "practical AI workflows",
    "custom software framework",
    "Kaltrid Technologies insights",
  ],
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <PageHeader
        label="Insights & Engineering Guides"
        title={
          <>
            Clear thinking on <span className="text-silver">systems that actually work.</span>
          </>
        }
        lead="Architectural blueprints, operational audits and technical frameworks written by the Kaltrid Technologies leadership team — practical engineering without hype."
      />

      <section className="py-16 sm:py-24 md:py-28">
        <div className="container-k">
          <ol className="space-y-10 md:space-y-12">
            {insights.map((article) => {
              const author = site.leadership.find((l) => l.id === article.authorId);
              return (
                <li key={article.slug}>
                  <Reveal className="edge-light group grid gap-8 border border-white/[0.08] bg-graphite/50 p-6 transition-colors duration-500 hover:border-white/25 md:grid-cols-12 md:p-9">
                    <div className="md:col-span-4">
                      <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-black">
                        <CloudImage
                          name={article.image}
                          sizes="(min-width:768px) 33vw, 100vw"
                          className="opacity-80 transition-transform duration-[1s] ease-[var(--ease-calibrated)] group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <span className="label-k absolute left-4 top-4 text-white/85">{article.index}</span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between md:col-span-8 md:pl-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-grey">
                          <span className="text-white/80">{article.category}</span>
                          <span>·</span>
                          <span>{article.readingTime}</span>
                          {author && (
                            <>
                              <span>·</span>
                              <span>
                                {author.name} ({author.shortRole})
                              </span>
                            </>
                          )}
                        </div>
                        <h2 className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-3xl">
                          <Link href={`/insights/${article.slug}`} className="hover:text-white/85">
                            {article.title}
                          </Link>
                        </h2>
                        <p className="mt-3.5 max-w-2xl text-[0.95rem] leading-[1.72] text-grey">{article.summary}</p>
                      </div>

                      <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-white/80"
                        >
                          <span className="border-b border-white/30 pb-0.5 group-hover:border-white">Read guide</span>
                          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
                        </Link>
                        <time dateTime={article.publishedAt} className="font-mono text-xs text-white/40">
                          {article.publishedAt}
                        </time>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
