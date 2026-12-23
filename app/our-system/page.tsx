import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SystemArchitecture } from "@/components/home/SystemArchitecture";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our System",
  description:
    "How Kaltrid connects customer interfaces, business applications, automation, data and operational insights into one cohesive business system.",
  alternates: { canonical: "/our-system" },
};

const principles = [
  {
    index: "01",
    title: "Single source of truth",
    text: "Customer records, stock, orders and documents live in one structured foundation — not copied across five apps.",
  },
  {
    index: "02",
    title: "Event-driven automation",
    text: "When something happens in one layer — an order placed, a booking confirmed, an invoice issued — downstream steps happen automatically.",
  },
  {
    index: "03",
    title: "Built to extend, not replace",
    text: "You don't always need to rip out what works. We integrate with the reliable tools you already use and engineer the missing pieces.",
  },
  {
    index: "04",
    title: "Observable by default",
    text: "Every system ships with clear visibility for operators — dashboards, logs and alerts so problems are spotted early.",
  },
];

export default function OurSystemPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our System", path: "/our-system" },
        ])}
      />
      <PageHeader
        label="Our System"
        title={
          <>
            One connected system. <span className="text-silver">Designed around your business.</span>
          </>
        }
        lead="Disconnected software creates hidden manual work. We architect digital systems as five coordinated layers — from what your customer touches to the data and insights that guide decisions."
      />

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k">
          <SystemArchitecture />
        </div>
      </section>

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k">
          <SectionHeader
            index="02"
            label="Architectural Principles"
            title="How the layers stay calibrated."
            size="md"
          />
          <ul className="mt-14 grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.index} className="bg-black p-8 md:p-10">
                <Reveal delay={i * 0.05}>
                  <span className="font-mono text-xs text-grey">{p.index}</span>
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] text-white">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-grey">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-k">
          <SectionHeader
            index="03"
            label="Delivery"
            title="From business problem to engineered system."
            size="md"
          />
          <div className="mt-16">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
