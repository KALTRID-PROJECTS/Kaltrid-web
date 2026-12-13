"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  count: number;
  /** Breakpoint at which the rail turns into a normal grid. */
  until?: "md" | "lg";
  /** Grid classes applied from the breakpoint upward (e.g. "md:grid-cols-3"). */
  gridClassName?: string;
  className?: string;
  label: string;
};

/**
 * Mobile: a swipeable, snap-scrolling rail of cards with a live progress indicator.
 * Desktop: falls back to a regular grid. Bounded with min-w-0 so it never expands a parent grid.
 */
export function Rail({ children, count, until = "md", gridClassName, className, label }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setIndex(Math.round(p * (count - 1)));
  }

  const isMd = until === "md";

  return (
    <div className={cn("min-w-0 max-w-full", className)}>
      <ul
        ref={ref}
        onScroll={onScroll}
        aria-label={label}
        className={cn(
          "no-scrollbar flex min-w-0 snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain",
          isMd
            ? "max-md:rail-bleed md:grid md:gap-px md:overflow-visible"
            : "max-lg:rail-bleed lg:grid lg:gap-px lg:overflow-visible",
          gridClassName
        )}
      >
        {children}
      </ul>

      <div className={cn("mt-5 flex items-center gap-4", isMd ? "md:hidden" : "lg:hidden")} aria-hidden>
        <span className="font-mono text-[0.7rem] tabular-nums tracking-[0.14em] text-white">
          {String(index + 1).padStart(2, "0")}
          <span className="text-white/35"> / {String(count).padStart(2, "0")}</span>
        </span>
        <span className="relative h-px flex-1 overflow-hidden bg-white/12">
          <span
            className="absolute inset-y-0 left-0 bg-white transition-[width] duration-500 ease-[var(--ease-calibrated)]"
            style={{ width: `${((index + 1) / count) * 100}%` }}
          />
        </span>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/40">Swipe</span>
      </div>
    </div>
  );
}

/** Card wrapper for Rail items — viewport-proportioned on mobile so next card peeks cleanly. */
export function RailItem({
  children,
  className,
  until = "md",
}: {
  children: React.ReactNode;
  className?: string;
  until?: "md" | "lg";
}) {
  return (
    <li
      className={cn(
        "shrink-0 snap-start",
        until === "md"
          ? "w-[80vw] max-w-[310px] sm:w-[330px] sm:max-w-none md:w-auto"
          : "w-[80vw] max-w-[310px] sm:w-[330px] sm:max-w-none lg:w-auto",
        className
      )}
    >
      {children}
    </li>
  );
}
