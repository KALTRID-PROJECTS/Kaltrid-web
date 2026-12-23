import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CloudImage } from "@/components/media/CloudImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Typical operational challenges and possible engineered systems across retail, fashion, wholesale, healthcare, education, real estate, hospitality, logistics and professional services.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <PageHeader
        label="Industries"
        title={
          <>
            Different industries. Different problems.{" "}
            <span className="text-silver">Precisely engineered systems.</span>
          </>
        }
        lead="We don't claim experience we haven't earned. Below are the operational patterns we understand across ten sectors — and the systems that can solve them."
      >
        <ul className="flex flex-wrap gap-2">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <a
                href={`#${ind.slug}`}
                className="inline-block rounded-full border border-white/12 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="py-20 md:py-28">
        <div className="container-k space-y-12 md:space-y-16">
          {industries.map((ind, i) => (
            <article key={ind.slug} id={ind.slug} className="scroll-mt-28">
              <Reveal className="edge-light grid gap-8 border border-white/[0.08] bg-graphite/50 p-6 md:grid-cols-12 md:p-10">
                <div className="md:col-span-4">
                  <div className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-black">
                    <CloudImage name={ind.image} sizes="(min-width:768px) 33vw, 100vw" className="opacity-75" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="label-k absolute left-4 top-4 text-white/85">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-white md:text-3xl">{ind.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-grey">{ind.intro}</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 md:col-span-8 md:border-l md:border-white/[0.08] md:pl-10">
                  <div>
                    <p className="label-k mb-5">Typical challenges</p>
                    <ul className="space-y-4">
                      {ind.challenges.map((c) => (
                        <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-white/75">
                          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-white/40" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="label-k mb-5">Possible digital systems</p>
                      <ul className="space-y-4">
                        {ind.systems.map((s) => (
                          <li key={s} className="flex gap-3 text-[0.9375rem] leading-relaxed text-white">
                            <span className="mt-[0.65rem] h-px w-3 shrink-0 bg-white" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/contact?requirement=${encodeURIComponent(ind.name)}`}
                      className="group mt-8 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white"
                    >
                      <span className="border-b border-white/25 pb-0.5 group-hover:border-white">
                        Discuss a {ind.name.toLowerCase()} challenge
                      </span>
                      <ArrowUpRight className="size-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
