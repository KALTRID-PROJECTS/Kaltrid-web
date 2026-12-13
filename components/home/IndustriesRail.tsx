import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Rail, RailItem } from "@/components/ui/Rail";
import { CloudImage } from "@/components/media/CloudImage";
import { industries } from "@/lib/content";

/** Mobile & tablet: photographic industry cards you swipe through. */
export function IndustriesRail() {
  return (
    <Rail count={industries.length} label="Industries" until="lg">
      {industries.map((ind, i) => (
        <RailItem key={ind.slug} until="lg">
          <Link
            href={`/industries#${ind.slug}`}
            className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-white/[0.1] bg-graphite p-5"
          >
            <div aria-hidden className="absolute inset-0">
              <CloudImage name={ind.image} sizes="(min-width:640px) 52vw, 80vw" className="opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/5" />
            </div>

            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[0.65rem] tracking-[0.16em] text-white/80">
                {String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
              </span>
              <ArrowUpRight className="size-4 text-white/80" strokeWidth={1.5} />
            </div>

            <div className="relative">
              <h3 className="text-[1.55rem] font-medium leading-[1.12] tracking-[-0.02em] text-white">{ind.name}</h3>
              <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/50">We can build</p>
              <ul className="mt-2.5 space-y-1.5">
                {ind.systems.slice(0, 2).map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[0.8125rem] leading-snug text-white/85">
                    <span className="mt-[0.5rem] h-px w-3 shrink-0 bg-white/70" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        </RailItem>
      ))}
    </Rail>
  );
}
