import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  label: string;
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  /** Hide the lead paragraph on small screens to keep mobile visual-first. */
  mobileLead?: boolean;
};

export function SectionHeader({
  label,
  index,
  title,
  lead,
  className,
  align = "left",
  as = "h2",
  size = "lg",
  mobileLead = true,
}: Props) {
  const H = as;
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("label-k flex items-center gap-3", align === "center" && "justify-center")}>
        {index && <span className="text-white/90">{index}</span>}
        <span aria-hidden className="h-px w-8 bg-white/25" />
        <span>{label}</span>
      </p>
      <H className={cn("mt-5 text-balance text-white", size === "lg" ? "display-lg" : "display-md")}>{title}</H>
      {lead && (
        <p className={cn("lead-k mt-5 max-w-2xl text-pretty", align === "center" && "mx-auto", !mobileLead && "max-md:hidden")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
