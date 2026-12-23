import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CloudImage } from "@/components/media/CloudImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, locationJsonLd } from "@/lib/seo";
import { getLocation, locations } from "@/lib/locations";
import { solutions } from "@/lib/content";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: loc.seo.title,
    description: loc.seo.description,
    keywords: loc.keywords,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: `${loc.seo.title} — Kaltrid Technologies`,
      description: loc.seo.description,
      url: `/locations/${loc.slug}`,
      type: "website",
    },
  };
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const matchedSolutions = loc.recommendedSolutions
    .map((s) => solutions.find((item) => item.slug === s))
    .filter((s): s is (typeof solutions)[number] => Boolean(s));

  const siblingLocations = locations.filter((l) => l.slug !== loc.slug);

  return (
    <>
      <JsonLd
        data={[
          locationJsonLd(loc),
          faqJsonLd(loc.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: loc.name, path: `/locations/${loc.slug}` },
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
            href="/locations"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-grey transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} /> All regions
          </Link>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label-k flex items-center gap-3">
                <span className="text-white/90">{loc.region}</span>
                <span className="h-px w-8 bg-white/30" />
                Serving {loc.shortName}
              </p>
              <h1 className="display-xl mt-6 text-balance text-white">{loc.headline}</h1>
              <p className="lead-k mt-6 max-w-2xl text-pretty">{loc.lead}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {loc.subRegions.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-full border border-white/12 bg-white/[0.02] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white/65"
                  >
                    {sub}
                  </span>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href={`/contact?requirement=${encodeURIComponent(`Project in ${loc.name}`)}`} size="lg">
                  Start a Conversation
                </Button>
                <Button href="/solutions" variant="secondary" size="lg" icon="right">
                  Explore Solutions
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.09] bg-graphite">
                <CloudImage name={loc.image} priority sizes="(min-width:1024px) 40vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                <span className="label-k absolute bottom-5 left-5 text-white/85">{loc.geoName}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional context */}
      <section className="border-b border-white/[0.07] py-16 sm:py-24">
        <div className="container-k grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-k">Market reality</p>
            <h2 className="display-md mt-4 text-white">Why businesses in {loc.shortName} engineer with Kaltrid.</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-pretty text-lg leading-[1.75] text-white/80">{loc.context}</p>
            <p className="mt-5 text-[0.95rem] leading-[1.75] text-grey">
              Led by CEO Muhammed Siyad and CTO Muhammed Rashid, Kaltrid Technologies begins every engagement by
              understanding how your operations actually flow — before designing and engineering the exact digital
              system required.
            </p>
          </div>
        </div>
      </section>

      {/* Challenges & priorities */}
      <section className="border-b border-white/[0.07] py-16 sm:py-24">
        <div className="container-k grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label-k">Operational bottlenecks in {loc.shortName}</p>
            <ol className="mt-8">
              {loc.challenges.map((c, i) => (
                <li key={c.title} className="border-t border-white/[0.08] py-6 last:border-b">
                  <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-2">
                    <span className="font-mono text-xs pt-1 text-grey">0{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-medium leading-snug text-white">{c.title}</h3>
                      <p className="mt-2 text-sm leading-[1.7] text-grey">{c.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6">
            <p className="label-k">What we engineer for {loc.shortName}</p>
            <ol className="mt-8">
              {loc.priorities.map((p, i) => (
                <li key={p.title} className="border-t border-white/[0.08] py-6 last:border-b">
                  <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-2">
                    <span className="font-mono text-xs pt-1 text-white/80">S.{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-medium leading-snug text-white">{p.title}</h3>
                      <p className="mt-2 text-sm leading-[1.7] text-white/70">{p.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Recommended disciplines */}
      <section className="border-b border-white/[0.07] py-16 sm:py-24">
        <div className="container-k">
          <p className="label-k">Core disciplines</p>
          <h2 className="display-md mt-4 max-w-2xl text-white">Systems engineered for {loc.name}.</h2>
          <ul className="mt-10 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {matchedSolutions.map((s) => (
              <li key={s.slug} className="bg-black">
                <Link
                  href={`/solutions/${s.slug}`}
                  className="group flex h-full flex-col justify-between p-6 transition-colors duration-500 hover:bg-graphite sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-grey">{s.index}</span>
                    <ArrowUpRight className="size-4 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" strokeWidth={1.5} />
                  </div>
                  <div className="mt-10">
                    <h3 className="text-lg font-medium leading-snug text-white">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-grey">{s.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Regional FAQ */}
      <section className="border-b border-white/[0.07] py-16 sm:py-24">
        <div className="container-k grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label-k">Frequently asked</p>
            <h2 className="display-md mt-4 text-white">Questions about working with Kaltrid in {loc.shortName}.</h2>
          </div>
          <dl className="lg:col-span-8">
            {loc.faqs.map((f) => (
              <div key={f.q} className="border-t border-white/[0.08] py-7 last:border-b">
                <dt className="text-lg font-medium leading-snug text-white">{f.q}</dt>
                <dd className="mt-3 text-[0.95rem] leading-[1.72] text-grey">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Other regions */}
      <section className="border-b border-white/[0.07] py-14">
        <div className="container-k">
          <p className="label-k mb-6">Other regions we serve</p>
          <ul className="flex flex-wrap gap-2">
            {siblingLocations.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/locations/${other.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-4 py-2 text-xs text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  {other.name}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
