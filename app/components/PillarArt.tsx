"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { fg } from "./tone";

// Scroll-driven drawings, one per area of expertise. `p` runs 0 → 1 as the step
// scrolls past. Fixed sample shapes, not data: nothing here claims a result.

const mono = { fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.02em" } as const;

/** p mapped onto [a, b] → [0, 1]. */
function useSpan(p: MotionValue<number>, a: number, b: number) {
  return useTransform(p, [a, b], [0, 1], { clamp: true });
}

// ------------------------------------------------------------------ AI

const LAYERS = [
  { x: 90, ys: [140, 220, 300, 380] },
  { x: 260, ys: [110, 190, 270, 350, 430] },
  { x: 430, ys: [180, 270, 360] },
];
const EDGES: [number, number, number, number][] = [];
LAYERS.slice(0, -1).forEach((l, li) => {
  const next = LAYERS[li + 1];
  l.ys.forEach((y1) => next.ys.forEach((y2) => EDGES.push([l.x, y1, next.x, y2])));
});

function Edge({ e, i, p }: { e: (typeof EDGES)[number]; i: number; p: MotionValue<number> }) {
  const start = 0.05 + (i / EDGES.length) * 0.5;
  const len = useSpan(p, start, start + 0.25);
  const lit = (i * 7) % 5 === 0;
  return (
    <motion.line
      x1={e[0]}
      y1={e[1]}
      x2={e[2]}
      y2={e[3]}
      stroke={lit ? "var(--color-ai)" : fg(0.16)}
      strokeWidth={lit ? 2 : 1.2}
      style={{ pathLength: len }}
    />
  );
}

function Node({ x, y, i, p, last }: { x: number; y: number; i: number; p: MotionValue<number>; last: boolean }) {
  const s = useSpan(p, 0.02 + i * 0.035, 0.12 + i * 0.035);
  return (
    <motion.g style={{ scale: s, opacity: s, transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={x} cy={y} r={last ? 15 : 11} fill={last ? "var(--color-ai)" : "var(--color-ink-2)"} stroke="var(--color-ai)" strokeWidth={2} />
    </motion.g>
  );
}

export function AiArt({ p }: { p: MotionValue<number> }) {
  const labels = useSpan(p, 0.55, 0.75);
  let n = 0;
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      {EDGES.map((e, i) => (
        <Edge key={i} e={e} i={i} p={p} />
      ))}
      {LAYERS.map((l, li) => l.ys.map((y) => <Node key={`${li}-${y}`} x={l.x} y={y} i={n++} p={p} last={li === LAYERS.length - 1} />))}
      <motion.g style={{ opacity: labels }} fill={fg(0.55)}>
        <text x={90} y={500} textAnchor="middle" style={mono}>your data</text>
        <text x={260} y={500} textAnchor="middle" style={mono}>model</text>
        <text x={430} y={500} textAnchor="middle" style={mono}>decision</text>
      </motion.g>
    </svg>
  );
}

// ------------------------------------------------------------------ Financial markets and trading

const PRICES = [62, 58, 64, 60, 70, 66, 74, 71, 80, 76, 88, 84, 94, 90, 102];
const X0 = 50;
const X1 = 480;
const Y = (v: number) => 440 - (v - 50) * 5.2;
const STEP = (X1 - X0) / (PRICES.length - 1);
const LINE = PRICES.map((v, i) => `${i ? "L" : "M"}${X0 + i * STEP} ${Y(v)}`).join(" ");
const AREA = `${LINE} L${X1} 450 L${X0} 450 Z`;

function Candle({ i, v, p }: { i: number; v: number; p: MotionValue<number> }) {
  const prev = PRICES[i - 1] ?? v;
  const up = v >= prev;
  const x = X0 + i * STEP;
  const top = Y(Math.max(v, prev));
  const bot = Y(Math.min(v, prev));
  const s = useSpan(p, 0.05 + (i / PRICES.length) * 0.6, 0.12 + (i / PRICES.length) * 0.6);
  return (
    <motion.g style={{ opacity: s, scaleY: s, transformBox: "fill-box", transformOrigin: "bottom" }}>
      <line x1={x} x2={x} y1={top - 10} y2={bot + 10} stroke={fg(0.35)} strokeWidth={1.5} />
      <rect x={x - 6} y={top} width={12} height={Math.max(4, bot - top)} rx={2} fill={up ? "var(--color-fin)" : fg(0.28)} />
    </motion.g>
  );
}

const MARKETS = ["Forex", "Stocks", "Crypto"];
const TAB_W = 78;
const EA_ROWS: [string, string][] = [
  ["Position size", "auto"],
  ["Drawdown limit", "on"],
  ["Kill switch", "armed"],
];

/** One row of the Expert Advisor panel, ticking on in turn. */
function EaRow({ row, i, p }: { row: [string, string]; i: number; p: MotionValue<number> }) {
  const o = useSpan(p, 0.5 + i * 0.06, 0.58 + i * 0.06);
  const y = 160 + i * 24;
  return (
    <motion.g style={{ opacity: o }}>
      <text x={66} y={y} fill={fg(0.6)} style={mono}>{row[0]}</text>
      <text x={234} y={y} textAnchor="end" fill={fg(0.92)} style={mono}>{row[1]}</text>
    </motion.g>
  );
}

export function TradeArt({ p }: { p: MotionValue<number> }) {
  // The market tabs step from forex to stocks to crypto as you scroll.
  const tabX = useTransform(p, [0.12, 0.3, 0.5, 0.68], [X0, X0 + TAB_W, X0 + TAB_W, X0 + TAB_W * 2], { clamp: true });
  const ea = useSpan(p, 0.42, 0.52);
  const draw = useSpan(p, 0.1, 0.8);
  const area = useSpan(p, 0.55, 0.9);
  const sigA = useSpan(p, 0.35, 0.45);
  const sigB = useSpan(p, 0.8, 0.9);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="tradeArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-fin)", stopOpacity: 0.32 }} />
          <stop offset="1" style={{ stopColor: "var(--color-fin)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((r) => (
        <line key={r} x1={X0} x2={X1} y1={130 + r * 80} y2={130 + r * 80} stroke={fg(0.08)} strokeWidth={1} />
      ))}
      {/* markets covered */}
      <g>
        {MARKETS.map((m, i) => (
          <text key={m} x={X0 + i * TAB_W + TAB_W / 2} y={62} textAnchor="middle" fill={fg(0.7)} style={mono}>
            {m}
          </text>
        ))}
        <line x1={X0} x2={X0 + TAB_W * 3} y1={80} y2={80} stroke={fg(0.12)} strokeWidth={1} />
        <motion.rect y={78} width={TAB_W} height={3} rx={1.5} fill="var(--color-fin)" style={{ x: tabX }} />
      </g>
      {/* the Expert Advisor running the strategy, with its risk controls */}
      <motion.g style={{ opacity: ea }}>
        <rect x={50} y={108} width={200} height={128} rx={12} fill="var(--color-ink-2)" stroke={fg(0.16)} />
        <text x={66} y={134} fill={fg(0.95)} style={{ ...mono, fontWeight: 600 }}>Expert Advisor</text>
        <circle cx={230} cy={130} r={4} fill="var(--color-fin)" />
        <line x1={66} x2={234} y1={145} y2={145} stroke={fg(0.1)} />
      </motion.g>
      {EA_ROWS.map((r, i) => (
        <EaRow key={r[0]} row={r} i={i} p={p} />
      ))}
      {PRICES.map((v, i) => (i % 2 === 0 ? <Candle key={i} i={i} v={v} p={p} /> : null))}
      <motion.path d={AREA} fill="url(#tradeArea)" style={{ opacity: area }} />
      <motion.path d={LINE} fill="none" stroke="var(--color-fin)" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" style={{ pathLength: draw }} />
      <motion.g style={{ opacity: sigA }}>
        <circle cx={X0 + 3 * STEP} cy={Y(PRICES[3])} r={8} fill="var(--color-ink-2)" stroke="var(--color-fin)" strokeWidth={3} />
        <text x={X0 + 3 * STEP} y={Y(PRICES[3]) + 34} textAnchor="middle" fill={fg(0.6)} style={mono}>entry signal</text>
      </motion.g>
      <motion.g style={{ opacity: sigB }}>
        <circle cx={X0 + 12 * STEP} cy={Y(PRICES[12])} r={8} fill="var(--color-ink-2)" stroke="var(--color-fin)" strokeWidth={3} />
        <text x={X0 + 12 * STEP} y={Y(PRICES[12]) - 22} textAnchor="middle" fill={fg(0.6)} style={mono}>risk check</text>
      </motion.g>
      <text x={X0} y={500} fill={fg(0.45)} style={mono}>sample market, illustrative</text>
    </svg>
  );
}

// ------------------------------------------------------------------ Technology and software

const BLOCKS = [
  { x: 92, y: 118, w: 336, h: 22 }, // nav
  { x: 92, y: 156, w: 200, h: 74 }, // hero copy
  { x: 308, y: 156, w: 120, h: 74, lit: true }, // hero art
  { x: 92, y: 246, w: 104, h: 58 },
  { x: 208, y: 246, w: 104, h: 58 },
  { x: 324, y: 246, w: 104, h: 58 },
];
const INFRA = [
  { label: "API", x: 130 },
  { label: "Data", x: 260 },
  { label: "Cloud", x: 390 },
];

/** One interface block, snapping into the layout in turn. */
function UiBlock({ b, i, p }: { b: (typeof BLOCKS)[number]; i: number; p: MotionValue<number> }) {
  const s = useSpan(p, 0.18 + i * 0.055, 0.28 + i * 0.055);
  const y = useTransform(s, [0, 1], [22, 0]);
  return (
    <motion.rect
      x={b.x}
      width={b.w}
      height={b.h}
      rx={8}
      fill={b.lit ? "var(--color-tech)" : fg(0.1)}
      stroke={b.lit ? "none" : fg(0.18)}
      style={{ y: useTransform(y, (v) => b.y + v), opacity: s }}
    />
  );
}

function InfraNode({ n, i, p }: { n: (typeof INFRA)[number]; i: number; p: MotionValue<number> }) {
  const line = useSpan(p, 0.55 + i * 0.05, 0.7 + i * 0.05);
  const box = useSpan(p, 0.62 + i * 0.05, 0.72 + i * 0.05);
  // a request travels down each line once it is drawn, on a loop of the scroll
  const t = useSpan(p, 0.75 + i * 0.04, 0.95);
  const cy = useTransform(t, [0, 1], [338, 412]);
  return (
    <g>
      <motion.path d={`M260 336 C260 372 ${n.x} 372 ${n.x} 412`} fill="none" stroke={fg(0.3)} strokeWidth={1.5} style={{ pathLength: line }} />
      <motion.g style={{ opacity: box }}>
        <rect x={n.x - 52} y={412} width={104} height={46} rx={10} fill="var(--color-ink-2)" stroke={fg(0.22)} />
        <text x={n.x} y={440} textAnchor="middle" fill={fg(0.85)} style={mono}>{n.label}</text>
      </motion.g>
      <motion.circle cx={useTransform(t, [0, 1], [260, n.x])} cy={cy} r={4.5} fill="var(--color-tech)" style={{ opacity: useTransform(t, [0, 0.1, 0.9, 1], [0, 1, 1, 0]) }} />
    </g>
  );
}

export function SoftwareArt({ p }: { p: MotionValue<number> }) {
  const frame = useSpan(p, 0.02, 0.22);
  const labels = useSpan(p, 0.72, 0.9);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      {/* the product's window draws itself, then its interface assembles */}
      <motion.rect x={70} y={70} width={380} height={262} rx={16} fill="none" stroke={fg(0.35)} strokeWidth={1.5} style={{ pathLength: frame }} />
      <motion.g style={{ opacity: frame }}>
        <line x1={70} x2={450} y1={102} y2={102} stroke={fg(0.14)} />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={92 + k * 16} cy={86} r={4.5} fill="none" stroke={fg(0.35)} strokeWidth={1.3} />
        ))}
      </motion.g>
      {BLOCKS.map((b, i) => (
        <UiBlock key={i} b={b} i={i} p={p} />
      ))}
      {/* and underneath it, the infrastructure it runs on */}
      {INFRA.map((n, i) => (
        <InfraNode key={n.label} n={n} i={i} p={p} />
      ))}
      <motion.g style={{ opacity: labels }} fill={fg(0.55)}>
        <text x={260} y={516} textAnchor="middle" style={mono}>design · build · deploy</text>
      </motion.g>
    </svg>
  );
}

// ------------------------------------------------------------------ Fintech

const LEDGER = ["Payment in", "Transfer out", "Payout", "Settled"];

function LedgerRow({ label, i, p }: { label: string; i: number; p: MotionValue<number> }) {
  const o = useSpan(p, 0.42 + i * 0.07, 0.5 + i * 0.07);
  const tick = useSpan(p, 0.5 + i * 0.07, 0.56 + i * 0.07);
  const y = 162 + i * 40;
  return (
    <motion.g style={{ opacity: o }}>
      <line x1={322} x2={470} y1={y + 16} y2={y + 16} stroke={fg(0.08)} />
      <text x={322} y={y} fill={fg(0.75)} style={mono}>{label}</text>
      <motion.path d={`M452 ${y - 6} l5 5 l9 -10`} fill="none" stroke="var(--color-fin)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: tick }} />
    </motion.g>
  );
}

const PRODUCTS = ["Wallets", "Payments", "Accounts"];

function ProductTile({ label, i, p }: { label: string; i: number; p: MotionValue<number> }) {
  const s = useSpan(p, 0.7 + i * 0.06, 0.8 + i * 0.06);
  const x = 50 + i * 146;
  return (
    <motion.g style={{ opacity: s, y: useTransform(s, [0, 1], [18, 0]) }}>
      <rect x={x} y={352} width={128} height={104} rx={14} fill="var(--color-ink-2)" stroke={i === 1 ? "var(--color-fin)" : fg(0.18)} strokeWidth={i === 1 ? 1.6 : 1} />
      <rect x={x + 16} y={372} width={36} height={6} rx={3} fill={i === 1 ? "var(--color-fin)" : fg(0.3)} />
      <rect x={x + 16} y={388} width={70} height={6} rx={3} fill={fg(0.14)} />
      <text x={x + 16} y={436} fill={fg(0.85)} style={mono}>{label}</text>
    </motion.g>
  );
}

export function FintechArt({ p }: { p: MotionValue<number> }) {
  const card = useSpan(p, 0.02, 0.16);
  const flow = useSpan(p, 0.14, 0.42);
  const hub = useSpan(p, 0.22, 0.32);
  const ledger = useSpan(p, 0.36, 0.46);
  const t = useSpan(p, 0.3, 0.62);
  const labels = useSpan(p, 0.8, 0.95);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      {/* a card payment goes through the gateway and lands in the ledger */}
      <motion.g style={{ opacity: card, x: useTransform(card, [0, 1], [-16, 0]) }}>
        <rect x={50} y={116} width={150} height={96} rx={14} fill="var(--color-ink-2)" stroke={fg(0.25)} />
        <rect x={66} y={138} width={28} height={20} rx={4} fill="none" stroke="var(--color-fin)" strokeWidth={1.6} />
        <rect x={66} y={182} width={84} height={6} rx={3} fill={fg(0.25)} />
      </motion.g>
      <motion.path d="M200 164 C222 164 222 164 238 164" fill="none" stroke={fg(0.3)} strokeWidth={1.5} style={{ pathLength: flow }} />
      <motion.g style={{ opacity: hub, scale: hub, transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx={262} cy={164} r={24} fill="var(--color-ink-2)" stroke="var(--color-fin)" strokeWidth={2} />
        <path d="M252 158 h20 M252 170 h20 M266 152 l6 6 l-6 6 M258 164 l-6 6 l6 6" fill="none" stroke="var(--color-fin)" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <motion.path d="M286 164 C298 164 300 164 310 164" fill="none" stroke={fg(0.3)} strokeWidth={1.5} style={{ pathLength: flow }} />
      <motion.circle cx={useTransform(t, [0, 0.45, 0.55, 1], [200, 238, 286, 312])} cy={164} r={4.5} fill="var(--color-fin)" style={{ opacity: useTransform(t, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }} />
      <motion.g style={{ opacity: ledger }}>
        <rect x={310} y={110} width={174} height={196} rx={14} fill="none" stroke={fg(0.2)} />
        <text x={322} y={134} fill={fg(0.95)} style={{ ...mono, fontWeight: 600 }}>Ledger</text>
      </motion.g>
      {LEDGER.map((l, i) => (
        <LedgerRow key={l} label={l} i={i} p={p} />
      ))}
      {/* the products built on top */}
      {PRODUCTS.map((l, i) => (
        <ProductTile key={l} label={l} i={i} p={p} />
      ))}
      <motion.g style={{ opacity: labels }} fill={fg(0.55)}>
        <text x={260} y={516} textAnchor="middle" style={mono}>payments · infrastructure · products</text>
      </motion.g>
    </svg>
  );
}

// ------------------------------------------------------------------ Business and enterprise

// Five steps of a process, tangled at first, then lined up into one clean flow.
const TANGLE = [
  [120, 330],
  [380, 150],
  [170, 170],
  [400, 360],
  [250, 260],
];
const LINED = [60, 160, 260, 360, 460].map((x) => [x, 250]);
const STAGES = ["intake", "review", "approve", "deliver", "report"];

function useNodeXY(t: MotionValue<number>, i: number) {
  const x = useTransform(t, [0, 1], [TANGLE[i][0], LINED[i][0]]);
  const y = useTransform(t, [0, 1], [TANGLE[i][1], LINED[i][1]]);
  return { x, y };
}

function Station({ i, t, p }: { i: number; t: MotionValue<number>; p: MotionValue<number> }) {
  const { x, y } = useNodeXY(t, i);
  const on = useSpan(p, 0.02 + i * 0.04, 0.1 + i * 0.04);
  const label = useSpan(p, 0.62 + i * 0.04, 0.7 + i * 0.04);
  return (
    <g>
      <motion.circle cx={x} cy={y} r={16} fill="var(--color-ink-2)" stroke="var(--color-tech)" strokeWidth={2} style={{ opacity: on }} />
      <motion.circle cx={x} cy={y} r={5} fill="var(--color-tech)" style={{ opacity: on }} />
      <motion.text x={LINED[i][0]} y={296} textAnchor="middle" fill={fg(0.6)} style={{ ...mono, opacity: label }}>
        {STAGES[i]}
      </motion.text>
    </g>
  );
}

export function EnterpriseArt({ p }: { p: MotionValue<number> }) {
  const t = useSpan(p, 0.18, 0.6);
  const d = useTransform(t, (v) =>
    TANGLE.map((_, i) => {
      const x = TANGLE[i][0] + (LINED[i][0] - TANGLE[i][0]) * v;
      const y = TANGLE[i][1] + (LINED[i][1] - TANGLE[i][1]) * v;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" "),
  );
  const draw = useSpan(p, 0.05, 0.3);
  const run = useSpan(p, 0.66, 0.96);
  const lanes = useSpan(p, 0.7, 0.9);
  const labels = useSpan(p, 0.82, 0.95);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      <motion.path d={d} fill="none" stroke={fg(0.3)} strokeWidth={1.6} strokeLinejoin="round" style={{ pathLength: draw }} />
      {/* once the flow is straight, work moves through it */}
      <motion.rect y={247} width={60} height={6} rx={3} fill="var(--color-tech)" style={{ x: useTransform(run, [0, 1], [60, 400]), opacity: useTransform(run, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }} />
      {STAGES.map((s, i) => (
        <Station key={s} i={i} t={t} p={p} />
      ))}
      {/* and the teams around it share one view of the work */}
      <motion.g style={{ opacity: lanes }}>
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={60} y={360 + r * 34} width={400} height={22} rx={6} fill={fg(0.06)} />
            <rect x={60} y={360 + r * 34} width={[260, 340, 190][r]} height={22} rx={6} fill={r === 1 ? "var(--color-tech)" : fg(0.16)} opacity={r === 1 ? 0.85 : 1} />
          </g>
        ))}
      </motion.g>
      <motion.g style={{ opacity: labels }} fill={fg(0.55)}>
        <text x={260} y={516} textAnchor="middle" style={mono}>streamline · manage · scale</text>
      </motion.g>
    </svg>
  );
}

// ------------------------------------------------------------------ Startup development

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
const BARS = [36, 58, 84, 116, 156];

function Bar({ h, i, p }: { h: number; i: number; p: MotionValue<number> }) {
  const s = useSpan(p, 0.6 + i * 0.06, 0.7 + i * 0.06);
  const x = 352 + i * 24;
  return <motion.rect x={x} width={16} rx={3} fill={i === BARS.length - 1 ? "var(--color-tech)" : fg(0.22)} style={{ height: useTransform(s, [0, 1], [0, h]), y: useTransform(s, [0, 1], [380, 380 - h]) }} />;
}

export function StartupArt({ p }: { p: MotionValue<number> }) {
  // idea → product → growth, left to right
  const idea = useSpan(p, 0.02, 0.14);
  const rays = useSpan(p, 0.1, 0.24);
  const link1 = useSpan(p, 0.22, 0.32);
  const phone = useSpan(p, 0.28, 0.5);
  const ui = useSpan(p, 0.44, 0.58);
  const link2 = useSpan(p, 0.54, 0.62);
  const curve = useSpan(p, 0.66, 0.92);
  const labels = useSpan(p, 0.4, 0.95);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      {/* the idea */}
      <motion.g style={{ opacity: idea, scale: idea, transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx={92} cy={270} r={20} fill="var(--color-tech)" />
      </motion.g>
      {RAYS.map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <motion.line
            key={a}
            x1={92 + Math.cos(r) * 30}
            y1={270 + Math.sin(r) * 30}
            x2={92 + Math.cos(r) * 44}
            y2={270 + Math.sin(r) * 44}
            stroke={fg(0.45)}
            strokeWidth={1.6}
            strokeLinecap="round"
            style={{ pathLength: rays }}
          />
        );
      })}
      <motion.path d="M142 270 H186" fill="none" stroke={fg(0.3)} strokeWidth={1.5} strokeDasharray="3 6" style={{ pathLength: link1 }} />
      {/* the product */}
      <motion.rect x={196} y={160} width={124} height={220} rx={20} fill="none" stroke={fg(0.4)} strokeWidth={1.6} style={{ pathLength: phone }} />
      <motion.g style={{ opacity: ui }}>
        <rect x={212} y={184} width={52} height={6} rx={3} fill={fg(0.35)} />
        <rect x={212} y={204} width={92} height={60} rx={10} fill="var(--color-tech)" opacity={0.9} />
        <rect x={212} y={278} width={92} height={8} rx={4} fill={fg(0.16)} />
        <rect x={212} y={296} width={70} height={8} rx={4} fill={fg(0.16)} />
        <rect x={212} y={330} width={92} height={30} rx={15} fill="none" stroke={fg(0.35)} />
      </motion.g>
      <motion.path d="M330 270 H344" fill="none" stroke={fg(0.3)} strokeWidth={1.5} strokeDasharray="3 6" style={{ pathLength: link2 }} />
      {/* the growth */}
      <line x1={344} x2={480} y1={380} y2={380} stroke={fg(0.14)} />
      {BARS.map((h, i) => (
        <Bar key={i} h={h} i={i} p={p} />
      ))}
      <motion.path d="M352 330 C390 320 420 290 470 214" fill="none" stroke="var(--color-tech)" strokeWidth={3} strokeLinecap="round" style={{ pathLength: curve }} />
      <motion.g style={{ opacity: labels }} fill={fg(0.6)}>
        <text x={92} y={420} textAnchor="middle" style={mono}>idea</text>
        <text x={258} y={420} textAnchor="middle" style={mono}>product</text>
        <text x={412} y={420} textAnchor="middle" style={mono}>growth</text>
      </motion.g>
      <text x={260} y={516} textAnchor="middle" fill={fg(0.45)} style={mono}>illustrative</text>
    </svg>
  );
}
