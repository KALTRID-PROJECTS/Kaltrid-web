import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CloudImage } from "@/components/media/CloudImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/home/FinalCTA";
import { getProject } from "@/lib/projects";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.07] pb-16 pt-28 md:pb-24 md:pt-40">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-k relative">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-grey transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.5} /> Back to work
          </Link>

          <div className="mt-10 max-w-4xl">
            {project.category && <p className="label-k mb-5">{project.category}</p>}
            <h1 className="display-xl text-balance text-white">{project.name}</h1>
            <p className="lead-k mt-7 max-w-2xl text-pretty">{project.summary}</p>
            {project.project_url && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
              >
                <span className="border-b border-white/30 pb-0.5 group-hover:border-white">Visit live project</span>
                <ArrowUpRight className="size-4" strokeWidth={1.5} />
              </a>
            )}
          </div>

          {project.cover_image && (
            <div className="relative mt-14 aspect-[16/9] overflow-hidden border border-white/[0.09] bg-graphite">
              <CloudImage publicId={project.cover_image} alt={`${project.name} overview`} priority sizes="100vw" />
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-white/[0.07] py-20 md:py-28">
        <div className="container-k grid gap-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-8">
            <Reveal>
              <p className="label-k">01 · Business challenge</p>
              <p className="mt-5 text-lg leading-relaxed text-white/85 whitespace-pre-line">{project.challenge}</p>
            </Reveal>

            <Reveal className="border-t border-white/[0.08] pt-12">
              <p className="label-k">02 · Solution engineered</p>
              <p className="mt-5 text-lg leading-relaxed text-white/85 whitespace-pre-line">{project.solution}</p>
            </Reveal>

            {project.features?.length > 0 && (
              <Reveal className="border-t border-white/[0.08] pt-12">
                <p className="label-k">03 · Key features</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 border border-white/[0.08] bg-graphite/40 p-4 text-sm text-white/85">
                      <span className="mt-2 h-px w-3 shrink-0 bg-white" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <aside className="lg:col-span-4 lg:border-l lg:border-white/[0.08] lg:pl-10">
            <div className="lg:sticky lg:top-32">
              <p className="label-k">Technology used</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.technologies?.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/[0.02] px-3.5 py-1.5 font-mono text-xs text-white/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {project.gallery?.length > 0 && (
        <section className="border-b border-white/[0.07] py-20 md:py-28">
          <div className="container-k">
            <p className="label-k mb-8">Product visuals</p>
            <div className="grid gap-6 md:grid-cols-2">
              {project.gallery.map((imgId, idx) => (
                <div key={imgId} className="relative aspect-[16/10] overflow-hidden border border-white/[0.08] bg-graphite">
                  <CloudImage publicId={imgId} alt={`${project.name} visual ${idx + 1}`} sizes="(min-width:768px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
