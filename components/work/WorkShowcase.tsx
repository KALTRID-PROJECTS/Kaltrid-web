import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/lib/projects";

/** Grid of real, published projects from Supabase. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
      {projects.map((p, i) => (
        <li key={p.id} className="bg-black">
          <Reveal delay={(i % 2) * 0.08}>
            <Link href={`/work/${p.slug}`} className="group block p-5 md:p-7">
              <div className="relative aspect-[16/10] overflow-hidden bg-graphite">
                <CloudImage
                  publicId={p.cover_image}
                  alt={`${p.name} — product visual`}
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="transition-transform duration-[1.2s] ease-[var(--ease-calibrated)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  {p.category && <p className="label-k mb-3">{p.category}</p>}
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-white">{p.name}</h3>
                  <p className="mt-2 max-w-md text-[0.9375rem] leading-relaxed text-grey">{p.summary}</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

const anatomy = [
  { k: "01", t: "Business challenge", d: "The operational problem, who it affects and what it costs — stated plainly." },
  { k: "02", t: "Solution engineered", d: "The system we designed, and why it was the right approach for this business." },
  { k: "03", t: "Key features", d: "The capabilities that matter to the people using the system every day." },
  { k: "04", t: "Technology used", d: "The stack, integrations and infrastructure — chosen for fit, not fashion." },
];

const capabilities = [
  { t: "Order & inventory platforms", d: "Multi-channel orders, stock and fulfilment in one system." },
  { t: "Customer & partner portals", d: "Self-service access to accounts, documents and requests." },
  { t: "Workflow automation pipelines", d: "Event-driven automations across existing business tools." },
  { t: "AI document processing", d: "Structured data extracted from invoices, forms and emails." },
  { t: "Operational dashboards", d: "Live visibility across sales, operations and finance." },
  { t: "Integration layers & APIs", d: "Reliable connections between platforms that don't talk today." },
];

/** Shown honestly when no projects are published yet. */
export function WorkCapabilities() {
  return (
    <div>
      <Reveal className="grid gap-4 border-y border-white/[0.08] py-7 md:grid-cols-12 md:gap-10 md:py-12">
        <p className="label-k pt-1.5 md:col-span-3">A note on our work</p>
        <p className="text-pretty text-base leading-[1.7] text-white/80 md:col-span-9 md:text-lg md:leading-[1.75]">
          Our first case studies are being prepared. We publish only real projects with approved visuals<span className="max-md:hidden"> — so instead of
          placeholders, here is exactly how every Kaltrid project will be documented, and the kinds of systems we are
          equipped to engineer</span>.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 md:mt-16 md:gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label-k mb-5 md:mb-8">Anatomy of a Kaltrid project</p>
          <ol className="grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08] md:block md:border-0 md:bg-transparent">
            {anatomy.map((a, i) => (
              <li key={a.k} className="bg-black p-4 md:border-t md:border-white/[0.08] md:p-0 md:py-6 md:last:border-b">
                <Reveal delay={i * 0.05} className="grid gap-3 md:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-xs text-grey md:pt-1">{a.k}</span>
                  <div>
                    <h3 className="text-[0.9375rem] font-medium leading-snug tracking-[-0.015em] text-white md:text-lg">{a.t}</h3>
                    <p className="mt-2 text-sm leading-[1.7] text-grey max-md:hidden">{a.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <p className="label-k mb-5 md:mb-8">Systems we are equipped to build</p>
          <ul className="grid grid-cols-2 gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08]">
            {capabilities.map((c, i) => (
              <li key={c.t} className="group bg-black p-4 transition-colors duration-500 hover:bg-graphite sm:p-7 md:p-8">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/40 sm:text-[0.65rem]">
                  <span className="max-sm:hidden">Capability </span>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[0.9375rem] font-medium leading-snug tracking-[-0.015em] text-white sm:mt-5 sm:text-lg">{c.t}</h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-grey max-sm:hidden">{c.d}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="group mt-8 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white">
            <span className="border-b border-white/25 pb-0.5 group-hover:border-white">Discuss a system like this</span>
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
