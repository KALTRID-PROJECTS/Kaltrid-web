"use client";

import { cn } from "@/lib/cn";

/** Tracks the pointer over any descendant `.spotlight` element and sets --mx/--my on it. */
export function SpotlightGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = (e.target as HTMLElement).closest<HTMLElement>(".spotlight");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div onPointerMove={onMove} className={cn(className)}>
      {children}
    </div>
  );
}
