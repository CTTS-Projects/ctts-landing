"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { fg } from "./tone";

// Three scroll-driven drawings, one per discipline. `p` runs 0 → 1 as the step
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

// ------------------------------------------------------------------ Security

const SHIELD = "M260 150 L345 182 Q350 184 350 190 L350 262 Q350 330 260 378 Q170 330 170 262 L170 190 Q170 184 175 182 Z";
const RINGS = [120, 180, 238];
const PROBES = [
  { a: -60, r: 238 },
  { a: 20, r: 238 },
  { a: 110, r: 180 },
  { a: 200, r: 238 },
  { a: 250, r: 180 },
  { a: 160, r: 120 },
];

function Probe({ a, r, i, p }: { a: number; r: number; i: number; p: MotionValue<number> }) {
  const rad = (a * Math.PI) / 180;
  const x = Math.round(260 + r * Math.cos(rad));
  const y = Math.round(264 + r * Math.sin(rad));
  const appear = useSpan(p, 0.1 + i * 0.07, 0.18 + i * 0.07);
  const secured = useSpan(p, 0.45 + i * 0.06, 0.5 + i * 0.06);
  const threat = useTransform(secured, [0, 1], [1, 0]);
  return (
    <motion.g style={{ opacity: appear }}>
      {/* a threat (coral) is contained (cobalt): the two crossfade */}
      <motion.circle cx={x} cy={y} r={9} fill="var(--color-trade)" style={{ opacity: threat }} />
      <motion.circle cx={x} cy={y} r={9} fill="var(--color-sec)" style={{ opacity: secured }} />
      <motion.circle cx={x} cy={y} r={20} fill="none" stroke="var(--color-sec)" strokeWidth={1.5} style={{ opacity: secured }} />
    </motion.g>
  );
}

export function SecArt({ p }: { p: MotionValue<number> }) {
  const shield = useSpan(p, 0.05, 0.45);
  const fillO = useSpan(p, 0.75, 0.95);
  const sweep = useTransform(p, [0, 1], [0, 540]);
  const labels = useSpan(p, 0.6, 0.8);
  return (
    <svg viewBox="0 0 520 540" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-sec)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--color-sec)", stopOpacity: 0.45 }} />
        </linearGradient>
      </defs>
      {RINGS.map((r) => (
        <circle key={r} cx={260} cy={264} r={r} fill="none" stroke={fg(0.12)} strokeDasharray="2 8" strokeWidth={2} />
      ))}
      {/* the scanning beam turns with the scroll */}
      <motion.g style={{ rotate: sweep, originX: "260px", originY: "264px" }}>
        <path d="M260 264 L498 264 A238 238 0 0 0 466 145 Z" fill="url(#beam)" />
      </motion.g>
      {PROBES.map((pr, i) => (
        <Probe key={i} {...pr} i={i} p={p} />
      ))}
      <motion.path d={SHIELD} fill="var(--color-sec)" style={{ opacity: fillO }} />
      <motion.path d={SHIELD} fill="none" stroke="var(--color-sec)" strokeWidth={3} strokeLinejoin="round" style={{ pathLength: shield }} />
      <motion.g style={{ opacity: fillO }} fill="none" stroke="var(--color-ink)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <rect x={234} y={258} width={52} height={42} rx={8} />
        <path d="M244 258 v-12 a16 16 0 0 1 32 0 v12" />
      </motion.g>
      <motion.g style={{ opacity: labels }} fill={fg(0.55)}>
        <text x={260} y={524} textAnchor="middle" style={mono}>monitored · contained · protected</text>
      </motion.g>
    </svg>
  );
}

// ------------------------------------------------------------------ Trading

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
      <rect x={x - 6} y={top} width={12} height={Math.max(4, bot - top)} rx={2} fill={up ? "var(--color-trade)" : fg(0.28)} />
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
          <stop offset="0" style={{ stopColor: "var(--color-trade)", stopOpacity: 0.32 }} />
          <stop offset="1" style={{ stopColor: "var(--color-trade)", stopOpacity: 0 }} />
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
        <motion.rect y={78} width={TAB_W} height={3} rx={1.5} fill="var(--color-trade)" style={{ x: tabX }} />
      </g>
      {/* the Expert Advisor running the strategy, with its risk controls */}
      <motion.g style={{ opacity: ea }}>
        <rect x={50} y={108} width={200} height={128} rx={12} fill="var(--color-ink-2)" stroke={fg(0.16)} />
        <text x={66} y={134} fill={fg(0.95)} style={{ ...mono, fontWeight: 600 }}>Expert Advisor</text>
        <circle cx={230} cy={130} r={4} fill="var(--color-trade)" />
        <line x1={66} x2={234} y1={145} y2={145} stroke={fg(0.1)} />
      </motion.g>
      {EA_ROWS.map((r, i) => (
        <EaRow key={r[0]} row={r} i={i} p={p} />
      ))}
      {PRICES.map((v, i) => (i % 2 === 0 ? <Candle key={i} i={i} v={v} p={p} /> : null))}
      <motion.path d={AREA} fill="url(#tradeArea)" style={{ opacity: area }} />
      <motion.path d={LINE} fill="none" stroke="var(--color-trade)" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" style={{ pathLength: draw }} />
      <motion.g style={{ opacity: sigA }}>
        <circle cx={X0 + 3 * STEP} cy={Y(PRICES[3])} r={8} fill="var(--color-ink-2)" stroke="var(--color-trade)" strokeWidth={3} />
        <text x={X0 + 3 * STEP} y={Y(PRICES[3]) + 34} textAnchor="middle" fill={fg(0.6)} style={mono}>entry signal</text>
      </motion.g>
      <motion.g style={{ opacity: sigB }}>
        <circle cx={X0 + 12 * STEP} cy={Y(PRICES[12])} r={8} fill="var(--color-ink-2)" stroke="var(--color-trade)" strokeWidth={3} />
        <text x={X0 + 12 * STEP} y={Y(PRICES[12]) - 22} textAnchor="middle" fill={fg(0.6)} style={mono}>risk check</text>
      </motion.g>
      <text x={X0} y={500} fill={fg(0.45)} style={mono}>sample market, illustrative</text>
    </svg>
  );
}
