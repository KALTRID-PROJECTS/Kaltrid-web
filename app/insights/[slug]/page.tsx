import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CloudImage } from "@/components/media/CloudImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { getInsight, insights } from "@/lib/insights";
import { solutions } from "@/lib/content";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) return {};
  const author = site.leadership.find((l) => l.id === article.authorId);
  return {
    title: article.title,
    description: article.summary,
    keywords: article.keywords,
    authors: author ? [{ name: `${author.name} (${author.role})` }] : undefined,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/insights/${article.slug}`,
      publishedTime: article.publishedAt,
      authors: author ? [author.name] : undefined,
    },
  };
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();

  const author = site.leadership.find((l) => l.id === article.authorId) ?? site.leadership[0];
  const related = article.relatedSolutions
    .map((s) => solutions.find((item) => item.slug === s))
    .filter((s): s is (typeof solutions)[number] => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(article),
          ...(article.faqs.length > 0 ? [faqJsonLd(article.faqs)] : []),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path: `/insights/${article.slug}` },
          ]),
        ]}
      />

      <article>
        <header className="relative overflow-hidden border-b border-white/[0.07] pb-14 pt-28 md:pb-20 md:pt-40">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <div className="container-k relative max-w-4xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-grey transition-colors hover:text-white"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.5} /> All insights
            </Link>

            <div className="mt-9 flex flex-wrap items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-grey">
              <span className="text-white/85">{article.category}</span>
              <span>·</span>
              <span>{article.readingTime}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            </div>

            <h1 className="display-lg mt-5 text-balance text-white">{article.title}</h1>
            <p className="lead-k mt-6 text-pretty">{article.summary}</p>

            <div className="mt-8 flex items-center gap-4 border-t border-white/[0.08] pt-6">
              <div>
                <p className="text-sm font-medium text-white">{author.name}</p>
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-grey">
                  {author.role} · Kaltrid Technologies
                </p>
              </div>
            </div>

            <div className="relative mt-10 aspect-[16/9] overflow-hidden border border-white/[0.09] bg-graphite">
              <CloudImage name={article.image} priority sizes="(min-width:1024px) 896px, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>
        </header>

        <div className="container-k max-w-4xl py-16 md:py-24">
          {/* Executive summary / key takeaways (high-signal block for readers & AI search engines) */}
          <aside className="edge-light border border-white/[0.1] bg-graphite/60 p-6 sm:p-8">
            <p className="label-k text-white/85">Key architectural takeaways</p>
            <ul className="mt-5 space-y-3.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.95rem] leading-[1.68] text-white/85">
                  <span className="mt-[0.65rem] h-px w-3.5 shrink-0 bg-white" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Body sections */}
          <div className="mt-14 space-y-12">
            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-2xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-3xl">
                  {sec.heading}
                </h2>
                <div className="mt-5 space-y-4 text-[1rem] leading-[1.8] text-white/75">
                  {sec.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-6 space-y-3.5 border-l border-white/20 pl-5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="text-[0.95rem] leading-[1.72] text-white/85">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQ */}
          {article.faqs.length > 0 && (
            <section className="mt-16 border-t border-white/[0.08] pt-14">
              <p className="label-k">Common questions</p>
              <dl className="mt-6">
                {article.faqs.map((f) => (
                  <div key={f.q} className="border-t border-white/[0.08] py-6 last:border-b">
                    <dt className="text-lg font-medium leading-snug text-white">{f.q}</dt>
                    <dd className="mt-3 text-[0.95rem] leading-[1.72] text-grey">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Related engineering disciplines */}
          <section className="mt-16 border-t border-white/[0.08] pt-14">
            <p className="label-k">Related solutions</p>
            <ul className="mt-6 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
              {related.map((s) => (
                <li key={s.slug} className="bg-black">
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group flex h-full flex-col justify-between p-6 transition-colors hover:bg-graphite"
                  >
                    <span className="font-mono text-xs text-grey">{s.index}</span>
                    <div className="mt-6 flex items-end justify-between gap-3">
                      <span className="text-base font-medium text-white">{s.title}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-white/60 group-hover:text-white" strokeWidth={1.5} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <FinalCTA />
    </>
  );
}
