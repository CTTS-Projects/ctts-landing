"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MARK, MARK_TRANSFORM, MARK_VIEWBOX } from "./markPaths";
import { fg } from "./tone";

/** The CTTS mark, exact to the original logo, in the current text colour. */
export function Mark({ className = "", title = "CTTS" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} fill="currentColor" className={className} role="img" aria-label={title}>
      <g transform={MARK_TRANSFORM}>
        <path d={MARK.arcTop} />
        <path d={MARK.steps} />
        <path d={MARK.arcBottom} />
      </g>
    </svg>
  );
}

// The C's circle, in mark coordinates.
const CX = 596;
const CY = 596;
// One stroke that sweeps round the C and uncovers the arcs as it goes.
const SWEEP = `M ${CX + 490} ${CY} A 490 490 0 1 0 ${CX - 490} ${CY} A 490 490 0 1 0 ${CX + 490} ${CY}`;
const ORBIT = 800;
/** Rounded so the server and the browser print identical coordinates. */
const r2 = (n: number) => Math.round(n * 100) / 100;
const DOTS = [
  { a: -38, c: "var(--color-ai)" },
  { a: 82, c: "var(--color-sec)" },
  { a: 202, c: "var(--color-trade)" },
];

/** The hero's mark: drawn on load, then turns and eases back as you scroll past. */
export function HeroMark() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

  return (
    <div ref={ref} className="relative aspect-square w-full">
      <motion.svg viewBox="-260 -260 1712 1712" className="h-full w-full" style={reduce ? undefined : { rotate, scale, opacity: fade }} aria-hidden>
        <defs>
          <mask id="sweep" maskUnits="userSpaceOnUse" x="-260" y="-260" width="1712" height="1712">
            <motion.path
              d={SWEEP}
              fill="none"
              stroke="white"
              strokeWidth={300}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
            />
          </mask>
        </defs>

        {/* the dial: a fine ring of ticks, longer every 45 degrees */}
        <motion.g initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.1 }}>
          <circle cx={CX} cy={CY} r={ORBIT} fill="none" stroke={fg(0.12)} strokeWidth={2} />
          {ticks.map((t) => {
            const long = t % 45 === 0;
            const r1 = ORBIT + 24;
            const rOut = ORBIT + (long ? 70 : 44);
            const rad = (t * Math.PI) / 180;
            return (
              <line
                key={t}
                x1={r2(CX + r1 * Math.cos(rad))}
                y1={r2(CY + r1 * Math.sin(rad))}
                x2={r2(CX + rOut * Math.cos(rad))}
                y2={r2(CY + rOut * Math.sin(rad))}
                stroke={long ? fg(0.4) : fg(0.14)}
                strokeWidth={long ? 4 : 3}
              />
            );
          })}
        </motion.g>

        {/* three disciplines circling the mark */}
        <g className={reduce ? "" : "origin-[596px_596px] animate-[spin_60s_linear_infinite]"}>
          {DOTS.map((d, i) => {
            const rad = (d.a * Math.PI) / 180;
            return (
              <motion.circle
                key={i}
                cx={r2(CX + ORBIT * Math.cos(rad))}
                cy={r2(CY + ORBIT * Math.sin(rad))}
                r={22}
                fill={d.c}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1.6 + i * 0.15 }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            );
          })}
        </g>

        {/* the C */}
        <g mask={reduce ? undefined : "url(#sweep)"} fill="var(--color-paper)">
          <g transform={MARK_TRANSFORM}>
            <path d={MARK.arcTop} />
            <path d={MARK.arcBottom} />
          </g>
        </g>
        {/* the steps rise in once the C is drawn */}
        <motion.g
          fill="var(--color-paper)"
          initial={reduce ? false : { opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 1.35 }}
        >
          <g transform={MARK_TRANSFORM}>
            <path d={MARK.steps} />
          </g>
        </motion.g>
      </motion.svg>
    </div>
  );
}
