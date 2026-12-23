import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectGrid, WorkCapabilities } from "@/components/work/WorkShowcase";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { getProjects } from "@/lib/projects";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects and engineered system capabilities from Kaltrid Technologies — real operational problems and the systems built to solve them.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <PageHeader
        label="Work"
        title={
          <>
            Technology should demonstrate <span className="text-silver">what it can solve.</span>
          </>
        }
        lead="Every system we publish documents the operational challenge, the architecture engineered to solve it, and the real product — never invented case studies or mock dashboards."
      />

      <section className="py-20 md:py-28">
        <div className="container-k">
          {projects.length > 0 ? <ProjectGrid projects={projects} /> : <WorkCapabilities />}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
