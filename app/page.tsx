import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Thinking } from "@/components/home/Thinking";
import { Engineer } from "@/components/home/Engineer";
import { IndustriesExplorer } from "@/components/home/IndustriesExplorer";
import { IndustriesRail } from "@/components/home/IndustriesRail";
import { SystemArchitecture } from "@/components/home/SystemArchitecture";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { AboutPreview } from "@/components/home/About";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ProjectGrid, WorkCapabilities } from "@/components/work/WorkShowcase";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { getProjects } from "@/lib/projects";

export const revalidate = 300;

const homeFaqs = [
  {
    q: "What does Kaltrid Technologies build?",
    a: "Kaltrid Technologies designs and engineers six connected disciplines: custom digital platforms, business process automation, connected e-commerce systems, practical AI-powered workflows, business management systems (dashboards, CRM and internal tools) and digital infrastructure (APIs, databases and cloud architecture).",
  },
  {
    q: "Who are the CEO and CTO of Kaltrid Technologies?",
    a: "Kaltrid Technologies is led by Chief Executive Officer (CEO) Muhammed Siyad and Chief Technology Officer (CTO) Muhammed Rashid.",
  },
  {
    q: "Which locations does Kaltrid Technologies serve?",
    a: "Kaltrid Technologies serves businesses across Kottakkal, Calicut (Kozhikode) and Kerala in India; across the UAE (Dubai & Abu Dhabi), Saudi Arabia, Qatar, Kuwait, Oman and Bahrain throughout the GCC; and across the United States.",
  },
  {
    q: "What does Calibrated Flow mean?",
    a: "Kaltrid combines Calibrate (precision, alignment and optimisation) with Grid (structure and connected systems). Calibrated Flow represents the seamless relationship between people, processes and technology.",
  },
];

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />
      <Problem />
      <Thinking />
      <Engineer />

      <section id="industries" className="overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="industries-title">
        <div className="container-k">
          <SectionHeader
            index="05"
            label="Industries"
            title={<span id="industries-title">Different industries. Different problems. Precisely engineered systems.</span>}
            lead="Every sector has its own operational patterns. These are the challenges we design for — and the kinds of systems that address them."
            mobileLead={false}
          />
          <div className="mt-10 lg:hidden">
            <IndustriesRail />
          </div>
          <div className="mt-20 hidden lg:block">
            <IndustriesExplorer />
          </div>
          <p className="mt-8 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-white/35 sm:mt-10 sm:text-[0.6875rem]">
            Typical challenges and possible systems — not a list of past clients.
          </p>
        </div>
      </section>

      <section id="system" className="relative overflow-hidden border-t border-white/[0.07] py-20 sm:py-28 lg:py-36" aria-labelledby="system-title">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="container-k relative">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              index="06"
              label="Our System"
              title={<span id="system-title">One connected system. Designed around your business.</span>}
              lead="Customer experiences, internal tools, automations and data shouldn't be separate projects. We design them as layers of one system — each feeding the next."
              mobileLead={false}
            />
            <Reveal className="shrink-0">
              <Link href="/our-system" className="group inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
                <span className="border-b border-white/25 pb-0.5 group-hover:border-white">See the full system</span>
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 sm:mt-16 md:mt-20">
            <SystemArchitecture />
          </div>
        </div>
      </section>

      <section id="process" className="overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="process-title">
        <div className="container-k">
          <SectionHeader
            index="07"
            label="How We Work"
            title={<span id="process-title">From business problem to engineered system.</span>}
            lead="A clear, staged process — so you always know what is happening, what comes next and why."
            mobileLead={false}
          />
          <div className="mt-10 sm:mt-16 md:mt-24">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <section id="work" className="overflow-x-clip border-t border-white/[0.07] py-16 sm:py-28 lg:py-36" aria-labelledby="work-title">
        <div className="container-k">
          <SectionHeader
            index="08"
            label="Work"
            title={<span id="work-title">Technology should demonstrate what it can solve.</span>}
          />
          <div className="mt-10 md:mt-16">
            {projects.length > 0 ? <ProjectGrid projects={projects.slice(0, 4)} /> : <WorkCapabilities />}
          </div>
        </div>
      </section>

      <AboutPreview />
      <FinalCTA />
    </>
  );
}
