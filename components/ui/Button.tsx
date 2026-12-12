import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "up-right" | "right" | "none";
  className?: string;
  size?: "md" | "lg";
};

export function Button({ href, children, variant = "primary", icon = "up-right", className, size = "md" }: Props) {
  const Icon = icon === "up-right" ? ArrowUpRight : icon === "right" ? ArrowRight : null;
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-500 ease-[var(--ease-calibrated)] will-change-transform",
    size === "lg" ? "h-13 px-7 text-[0.95rem]" : "h-11 px-5 text-sm",
    variant === "primary" &&
      "bg-white text-black shadow-[0_0_0_1px_rgba(255,255,255,0.4),0_8px_30px_-8px_rgba(255,255,255,0.35)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.7),0_10px_40px_-6px_rgba(255,255,255,0.5)]",
    variant === "secondary" &&
      "border border-white/20 bg-white/[0.02] text-white hover:border-white/50 hover:bg-white/[0.06]",
    variant === "ghost" && "px-0 text-white/80 hover:text-white",
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          aria-hidden
          className={cn(
            "size-4 transition-transform duration-500 ease-[var(--ease-calibrated)]",
            icon === "up-right" ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1"
          )}
          strokeWidth={1.75}
        />
      )}
    </>
  );
  if (external)
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
