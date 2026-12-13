"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/* Five everyday tools — scattered (before) vs. connected through one system (after). */
const nodes = [
  { label: "Spreadsheets", before: [82, 60], after: [68, 108] },
  { label: "Inbox", before: [282, 48], after: [292, 108] },
  { label: "Chat", before: [194, 136], after: [180, 38] },
  { label: "Store", before: [76, 236], after: [98, 254] },
  { label: "Accounts", before: [284, 226], after: [262, 254] },
];
const brokenLinks = [
  [0, 1],
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 4],
];
const HUB = [180, 150];
const NW = 108;
const NH = 28;

export function SystemShift() {
  const [connected, setConnected] = useState(false);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Tell the story once: auto-connect shortly after the figure comes into view.
  useEffect(() => {
    if (touched || !ref.current) return;
    const el = ref.current;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = setTimeout(() => setConnected(true), reduce ? 0 : 1600);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [touched, reduce]);

  const choose = (v: boolean) => {
    setTouched(true);
    setConnected(v);
  };

  return (
    <div ref={ref} className="edge-light relative w-full max-w-full overflow-hidden border border-white/[0.09] bg-gradient-to-b from-graphite/80 to-black">
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)] transition-opacity duration-1000",
          connected ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Segmented control */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3 sm:px-5">
        <span className="label-k text-white/55">Fig. 01</span>
        <div className="relative grid grid-cols-2 rounded-full border border-white/12 p-0.5" role="tablist" aria-label="System state">
          <span
            aria-hidden
            className={cn(
              "absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-white transition-transform duration-500 ease-[var(--ease-calibrated)]",
              connected && "translate-x-full"
            )}
          />
          {[
            { v: false, t: "Today" },
            { v: true, t: "Connected" },
          ].map((o) => (
            <button
              key={o.t}
              type="button"
              role="tab"
              aria-selected={connected === o.v}
              onClick={() => choose(o.v)}
              className={cn(
                "relative z-10 px-3.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors duration-300",
                connected === o.v ? "text-black" : "text-white/60"
              )}
            >
              {o.t}
            </button>
          ))}
        </div>
      </div>

      <div className="px-2 py-2 sm:px-3">
        <svg viewBox="0 0 360 300" className="relative block h-auto w-full max-w-full" role="img" aria-label={connected ? "Five business tools connected through one central system" : "Five business tools disconnected, linked only by manual work"}>
        {/* BEFORE: broken links */}
        <g className="transition-opacity duration-300" style={{ opacity: connected ? 0 : 1 }}>
          {brokenLinks.map(([a, b], i) => {
            const [x1, y1] = nodes[a].before;
            const [x2, y2] = nodes[b].before;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const k = 0.09;
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={mx - (x2 - x1) * k} y2={my - (y2 - y1) * k} stroke="#fff" strokeOpacity="0.28" strokeDasharray="2 4" />
                <line x1={mx + (x2 - x1) * k} y1={my + (y2 - y1) * k} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.28" strokeDasharray="2 4" />
                <g transform={`translate(${mx} ${my})`} stroke="#fff" strokeOpacity="0.75">
                  <line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5" />
                  <line x1="3.5" y1="-3.5" x2="-3.5" y2="3.5" />
                </g>
              </g>
            );
          })}
        </g>

        {/* AFTER: every tool flows through one system */}
        <g
          className="transition-opacity duration-700"
          style={{ opacity: connected ? 1 : 0, transitionDelay: connected ? "450ms" : "0ms" }}
        >
          {nodes.map((n) => (
            <g key={n.label}>
              <line x1={n.after[0]} y1={n.after[1]} x2={HUB[0]} y2={HUB[1]} stroke="#fff" strokeOpacity="0.18" />
              <line
                x1={n.after[0]}
                y1={n.after[1]}
                x2={HUB[0]}
                y2={HUB[1]}
                stroke="#fff"
                strokeOpacity="0.85"
                strokeDasharray="3 9"
                className="animate-flow"
              />
            </g>
          ))}
          <circle cx={HUB[0]} cy={HUB[1]} r="52" fill="none" stroke="#fff" strokeOpacity="0.08" />
          <circle cx={HUB[0]} cy={HUB[1]} r="78" fill="none" stroke="#fff" strokeOpacity="0.05" strokeDasharray="2 5" />
        </g>

        {/* Hub (approved Kaltrid mark) */}
        <g
          className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: connected ? 1 : 0,
            transform: `scale(${connected ? 1 : 0.6})`,
            transformOrigin: `${HUB[0]}px ${HUB[1]}px`,
            transitionDelay: connected ? "350ms" : "0ms",
          }}
        >
          <rect x={HUB[0] - 28} y={HUB[1] - 28} width="56" height="56" rx="12" fill="#0a0a0a" stroke="#fff" strokeOpacity="0.85" />
          <image href="/brand/kaltrid-mark-white.png" x={HUB[0] - 15} y={HUB[1] - 12.2} width="30" height="24.4" preserveAspectRatio="xMidYMid meet" />
        </g>

        {/* Tool nodes — glide from scattered to orbit */}
        {nodes.map((n) => {
          const [x, y] = connected ? n.after : n.before;
          return (
            <g
              key={n.label}
              style={{
                transform: `translate(${x - NW / 2}px, ${y - NH / 2}px)`,
                transition: reduce ? undefined : "transform 800ms cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <rect
                width={NW}
                height={NH}
                rx="14"
                fill="#0b0b0b"
                stroke="#fff"
                strokeOpacity={connected ? 0.6 : 0.22}
                style={{ transition: "stroke-opacity 600ms" }}
              />
              <circle cx="12" cy={NH / 2} r="2.2" fill="#fff" fillOpacity={connected ? 1 : 0.35} style={{ transition: "fill-opacity 600ms" }} />
              <text x={NW / 2 + 6} y={NH / 2 + 3.5} textAnchor="middle" fontSize="9.5" fill={connected ? "#fff" : "#a3a3a3"} className="font-mono" letterSpacing="0.3">
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
      </div>

      <p className="relative min-h-[3.25rem] border-t border-white/[0.08] px-4 py-3.5 text-[0.8125rem] leading-relaxed text-white/70 sm:px-5" aria-live="polite">
        {connected ? (
          <span key="a" className="fade-up block">
            <span className="text-white">One connected system.</span> Data flows once — no re-entry, no chasing.
          </span>
        ) : (
          <span key="b" className="fade-up block">
            <span className="text-white">Five tools, zero connections.</span> Every <span className="text-white">×</span> is manual work.
          </span>
        )}
      </p>
    </div>
  );
}
