"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { heroLayers } from "@/lib/content";
import { cn } from "@/lib/cn";

/* Tight, balanced isometric geometry so planes fill the frame cleanly on both mobile & desktop */
const VB_W = 580;
const VB_H = 510;
const CX = 196;
const W = 152;
const H = 74;
const T = 7;
const Y0 = 96;
const GAP = 63;

const lerp = (a: number[], b: number[], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (arr: number[][]) => arr.map((p) => p.join(",")).join(" ");

export function HeroSystem() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % heroLayers.length), 2800);
    return () => clearInterval(id);
  }, [reduce, paused, inView]);

  const layer = heroLayers[active];
  const ys = heroLayers.map((_, i) => Y0 + i * GAP);
  const travel = ys[ys.length - 1] - ys[0];

  return (
    <div
      ref={ref}
      className={cn(
        "relative select-none max-lg:edge-light max-lg:overflow-hidden max-lg:border max-lg:border-white/[0.09] max-lg:bg-gradient-to-b max-lg:from-graphite/80 max-lg:to-black/80 max-lg:p-5 sm:max-lg:p-7",
        !inView && "paused"
      )}
    >
      {/* Mobile card header */}
      <div className="mb-3 flex items-center justify-between lg:hidden">
        <span className="label-k text-white/60">Connected System</span>
        <span className="font-mono text-[0.65rem] tracking-[0.16em] text-white/45">
          {String(active + 1).padStart(2, "0")} / 0{heroLayers.length}
        </span>
      </div>

      {/* Soft atmospheric silver halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[38%] top-[44%] size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.11),transparent)]"
      />

      <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="relative block h-auto w-full max-w-full"
          role="group"
          aria-label="Connected business system: customers, commerce, operations, automation, intelligence and data layers"
          onMouseLeave={() => setPaused(false)}
        >
          <defs>
            <linearGradient id="hs-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.03" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="hs-top-active" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.34" />
              <stop offset="0.55" stopColor="#fff" stopOpacity="0.08" />
              <stop offset="1" stopColor="#fff" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="hs-spine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.12" stopColor="#fff" stopOpacity="0.8" />
              <stop offset="0.88" stopColor="#fff" stopOpacity="0.8" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="hs-node">
              <stop offset="0" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {[...heroLayers].map((_, k) => {
            const i = heroLayers.length - 1 - k;
            const l = heroLayers[i];
            const y = ys[i];
            const isActive = i === active;
            const Tp = [CX, y - H];
            const R = [CX + W, y];
            const B = [CX, y + H];
            const L = [CX - W, y];
            const grid = [0.25, 0.5, 0.75].flatMap((t) => [
              [lerp(L, Tp, t), lerp(B, R, t)],
              [lerp(Tp, R, t), lerp(L, B, t)],
            ]);
            return (
              <g
                key={l.id}
                role="button"
                tabIndex={0}
                aria-label={`${l.label}: ${l.text}`}
                aria-pressed={isActive}
                onMouseEnter={() => {
                  setPaused(true);
                  setActive(i);
                }}
                onFocus={() => setActive(i)}
                onClick={() => {
                  setPaused(true);
                  setActive(i);
                }}
                className="cursor-pointer outline-none"
                style={{
                  transform: `translateY(${isActive ? -10 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <polygon
                  points={pts([L, B, [B[0], B[1] + T], [L[0], L[1] + T]])}
                  fill="#0b0b0b"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                <polygon
                  points={pts([B, R, [R[0], R[1] + T], [B[0], B[1] + T]])}
                  fill="#151515"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                <polygon points={pts([Tp, R, B, L])} fill="#050505" fillOpacity="0.94" />
                <polygon
                  points={pts([Tp, R, B, L])}
                  fill={isActive ? "url(#hs-top-active)" : "url(#hs-top)"}
                  stroke={isActive ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.24)"}
                  strokeWidth={isActive ? 1.3 : 1}
                  style={{ transition: "stroke 500ms" }}
                />
                {grid.map(([a, b], gi) => (
                  <line
                    key={gi}
                    x1={a[0]}
                    y1={a[1]}
                    x2={b[0]}
                    y2={b[1]}
                    stroke="#fff"
                    strokeOpacity={isActive ? 0.14 : 0.055}
                    strokeWidth="1"
                  />
                ))}
                <line
                  x1={L[0]}
                  y1={L[1]}
                  x2={Tp[0]}
                  y2={Tp[1]}
                  stroke="#fff"
                  strokeOpacity={isActive ? 0.92 : 0.35}
                  strokeWidth={isActive ? 1.3 : 1}
                />
                <line
                  x1={R[0] + 7}
                  y1={y}
                  x2={R[0] + 38}
                  y2={y}
                  stroke="#fff"
                  strokeOpacity={isActive ? 0.85 : 0.28}
                  strokeWidth="1"
                />
                <circle cx={R[0]} cy={y} r={isActive ? 3 : 2} fill="#fff" fillOpacity={isActive ? 1 : 0.5} />
                <text
                  x={R[0] + 48}
                  y={y - 7}
                  className="font-mono"
                  fontSize="11.5"
                  letterSpacing="2.2"
                  fill={isActive ? "#d4d4d4" : "#808080"}
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
                <text
                  x={R[0] + 48}
                  y={y + 13}
                  fontSize="18.5"
                  fontWeight={isActive ? 500 : 400}
                  letterSpacing="0"
                  fill={isActive ? "#fff" : "rgba(255,255,255,0.52)"}
                  style={{ transition: "fill 500ms" }}
                >
                  {l.label}
                </text>
              </g>
            );
          })}

          <line
            x1={CX}
            y1={ys[0] - 18}
            x2={CX}
            y2={ys[ys.length - 1] + 18}
            stroke="url(#hs-spine)"
            strokeWidth="1"
            strokeDasharray="3 7"
            className="animate-flow"
          />
          {ys.map((y, i) => (
            <circle
              key={i}
              cx={CX}
              cy={y - (i === active ? 10 : 0)}
              r={i === active ? 3.5 : 2}
              fill="#fff"
              fillOpacity={i === active ? 1 : 0.55}
              style={{ transition: "cy 700ms cubic-bezier(0.22,1,0.36,1), r 400ms" }}
            />
          ))}
          {!reduce && (
            <g className="animate-pulse-travel" style={{ ["--travel" as string]: `${travel}px` }}>
              <circle cx={CX} cy={ys[0]} r="14" fill="url(#hs-node)" opacity="0.65" />
              <circle cx={CX} cy={ys[0]} r="2.5" fill="#fff" />
            </g>
          )}
        </svg>
      </div>

      {/* Live readout + sleek minimal step dots on mobile */}
      <div
        className="relative mt-4 flex flex-col gap-3.5 border-t border-white/10 pt-4 lg:ml-[4%] lg:mt-3 lg:max-w-md lg:pt-5"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5">
          <span className="label-k mt-0.5 text-white/90">{String(active + 1).padStart(2, "0")}</span>
          <div className="min-h-[3.25rem] flex-1">
            <p key={layer.id} className="fade-up text-sm font-medium text-white">
              {layer.label}
            </p>
            <p
              key={`${layer.id}-t`}
              className="fade-up mt-1 text-[0.8125rem] leading-relaxed text-grey sm:text-sm"
              style={{ ["--d" as string]: "80ms" }}
            >
              {layer.text}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 lg:hidden" role="tablist" aria-label="Select system layer">
          {heroLayers.map((l, i) => {
            const isActive = i === active;
            return (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={l.label}
                onClick={() => {
                  setPaused(true);
                  setActive(i);
                }}
                className="grid size-5 place-items-center"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-400",
                    isActive ? "w-4 bg-white" : "w-1.5 bg-white/25 hover:bg-white/50"
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
