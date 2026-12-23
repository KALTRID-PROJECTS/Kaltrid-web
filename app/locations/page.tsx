import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CloudImage } from "@/components/media/CloudImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { locations, type LocationRegion } from "@/lib/locations";

export const metadata: Metadata = {
  title: "Locations — Kerala, UAE, GCC & USA",
  description:
    "Kaltrid Technologies engineers custom software, business automation, commerce platforms and AI systems for businesses across Kottakkal, Calicut, Kerala, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, the GCC and the United States.",
  keywords: [
    "software company Kottakkal",
    "software company Calicut Kozhikode",
    "custom software Kerala",
    "custom software Dubai UAE",
    "business automation GCC",
    "custom software USA",
    "Kaltrid Technologies locations",
  ],
  alternates: { canonical: "/locations" },
};

const groups: LocationRegion[] = ["Kerala & India", "UAE & GCC", "North America"];

export default function LocationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />

      <PageHeader
        label="Global Coverage"
        title={
          <>
            Engineered without borders.{" "}
            <span className="text-silver">Built around local business realities.</span>
          </>
        }
        lead="We design and engineer connected software systems for ambitious businesses across Kottakkal, Calicut and Kerala, throughout Dubai and the entire GCC, and across the United States."
      >
        <ul className="flex flex-wrap gap-2">
          {locations.map((loc) => (
            <li key={loc.slug}>
              <Link
                href={`/locations/${loc.slug}`}
                className="inline-block rounded-full border border-white/12 px-3.5 py-1.5 text-xs text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                {loc.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="py-16 sm:py-24 md:py-28">
        <div className="container-k space-y-20">
          {groups.map((group) => {
            const items = locations.filter((l) => l.region === group);
            return (
              <div key={group}>
                <div className="mb-10 flex items-center gap-4">
                  <p className="label-k text-white/85">{group}</p>
                  <span className="h-px flex-1 bg-white/[0.08]" />
                  <span className="font-mono text-xs text-grey">{String(items.length).padStart(2, "0")}</span>
                </div>

                <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
                  {items.map((loc) => (
                    <li key={loc.slug} className="bg-black">
                      <Reveal className="h-full">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="group relative flex h-full flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:bg-graphite/60 sm:p-8"
                        >
                          <div>
                            <div className="relative mb-6 aspect-[16/9] overflow-hidden border border-white/[0.08] bg-graphite">
                              <CloudImage
                                name={loc.image}
                                sizes="(min-width:1024px) 30vw, (min-width:768px) 48vw, 100vw"
                                className="opacity-75 transition-transform duration-[1s] ease-[var(--ease-calibrated)] group-hover:scale-[1.04]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
                              <span className="label-k absolute left-4 top-3.5 text-white/85">{loc.countryCode}</span>
                            </div>

                            <div className="flex items-start justify-between gap-4">
                              <h2 className="text-xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                                {loc.name}
                              </h2>
                              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-white/75 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                                <ArrowUpRight className="size-4" strokeWidth={1.5} />
                              </span>
                            </div>

                            <p className="mt-3.5 text-sm leading-[1.7] text-grey">{loc.lead}</p>
                          </div>

                          <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-5">
                            {loc.subRegions.slice(0, 4).map((sub) => (
                              <li
                                key={sub}
                                className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-white/50"
                              >
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
