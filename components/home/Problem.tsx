import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { problems } from "@/lib/content";

export function Problem() {
  return (
    <section id="problem" className="relative border-t border-white/[0.07] py-20 sm:py-28 lg:py-36" aria-labelledby="problem-title">
      <div className="container-k grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              index="02"
              label="The Real Problem"
              title={<span id="problem-title">Your business shouldn&apos;t have to work around disconnected systems.</span>}
              lead="Most operational friction isn't caused by people. It's caused by tools that were never designed to work together — and the manual effort needed to hold them in place."
              size="md"
            />
            <Reveal delay={0.1} className="mt-12">
              <DisconnectedFigure />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:pl-4">
          {problems.map((p, i) => (
            <li key={p.title} className="group relative border-t border-white/[0.08] last:border-b">
              <Reveal delay={i * 0.04} className="grid gap-3 py-8 sm:grid-cols-[4.5rem_1fr] sm:gap-5 md:py-10">
                <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-white transition-all duration-700 ease-[var(--ease-calibrated)] group-hover:w-full" />
                <span className="label-k pt-1.5 text-white/60">P.{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-medium leading-snug tracking-[-0.015em] text-white md:text-[1.375rem]">{p.title}</h3>
                  <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.7] text-grey">{p.text}</p>
                  <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-white/55">
                    <span className="uppercase tracking-[0.16em] text-white/35">Symptom</span>
                    <span className="h-px w-5 bg-white/20" />
                    <span>{p.symptom}</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Fig. 01 — a typical operation: tools that don't talk to each other. */
function DisconnectedFigure() {
  const nodes = [
    { x: 40, y: 40, label: "Spreadsheets" },
    { x: 250, y: 24, label: "Inbox" },
    { x: 150, y: 128, label: "Chat" },
    { x: 26, y: 210, label: "Store" },
    { x: 262, y: 200, label: "Accounts" },
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 4],
  ];
  const c = (n: (typeof nodes)[number]) => [n.x + 50, n.y + 15];
  return (
    <figure className="border border-white/[0.08] bg-graphite/40 p-5 sm:p-6">
      <svg viewBox="0 0 370 250" className="w-full" role="img" aria-label="Diagram of five disconnected business tools linked only by manual work">
        {links.map(([a, b], i) => {
          const [x1, y1] = c(nodes[a]);
          const [x2, y2] = c(nodes[b]);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={mx - (x2 - x1) * 0.08} y2={my - (y2 - y1) * 0.08} stroke="#fff" strokeOpacity="0.25" strokeDasharray="2 4" />
              <line x1={mx + (x2 - x1) * 0.08} y1={my + (y2 - y1) * 0.08} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.25" strokeDasharray="2 4" />
              <g transform={`translate(${mx} ${my})`} stroke="#fff" strokeOpacity="0.6">
                <line x1="-3" y1="-3" x2="3" y2="3" />
                <line x1="3" y1="-3" x2="-3" y2="3" />
              </g>
            </g>
          );
        })}
        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x} y={n.y} width="100" height="30" rx="3" fill="#0d0d0d" stroke="#fff" strokeOpacity="0.22" />
            <text x={n.x + 50} y={n.y + 19.5} textAnchor="middle" fontSize="11" fill="#bdbdbd" className="font-mono" letterSpacing="0.5">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="label-k mt-5 leading-relaxed normal-case tracking-[0.08em]">
        Fig. 01 — Five tools. No connections. Every <span className="text-white/70">×</span> is a manual step.
      </figcaption>
    </figure>
  );
}
