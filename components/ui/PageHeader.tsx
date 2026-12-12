import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export function PageHeader({ label, title, lead, children, className }: Props) {
  return (
    <section className={cn("relative overflow-hidden border-b border-white/[0.07] pb-12 pt-24 sm:pb-16 sm:pt-32 md:pb-24 md:pt-44", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute -right-[15%] -top-[35%] h-[65vh] w-[65vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.08),transparent)]" />
        <div className="noise" />
      </div>
      <div className="container-k relative">
        <Reveal>
          <p className="label-k flex items-center gap-3">
            <span className="h-px w-8 bg-white/30" />
            <span>{label}</span>
          </p>
          <h1 className="display-xl mt-6 max-w-4xl text-balance text-white">{title}</h1>
          {lead && <p className="lead-k mt-6 max-w-2xl text-pretty">{lead}</p>}
          {children && <div className="mt-10">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
