"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import { reach, vision } from "../content";
import Grain from "./Grain";
import { Reveal } from "./ui";
import { fg } from "./tone";

/** One word of the vision: dim until the scroll reaches it. */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.16, 1], { clamp: true });
  return (
    <motion.span style={{ opacity: o }} className="inline">
      {w}{" "}
    </motion.span>
  );
}

function Vision() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const words = vision.split(" ");
  return (
    <p ref={ref} className="relative max-w-[22em] font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
      {words.map((w, i) => (
        <Word key={i} w={w} i={i} n={words.length} p={p} />
      ))}
    </p>
  );
}

const R = 160;
const MERIDIANS = 9;
const LATS = [-60, -30, 0, 30, 60];

function Meridian({ i, phase }: { i: number; phase: MotionValue<number> }) {
  const rx = useTransform(phase, (ph) => Math.round(R * Math.abs(Math.cos(ph + (i * Math.PI) / MERIDIANS)) * 10) / 10);
  return <motion.ellipse cx={200} cy={200} ry={R} rx={rx} fill="none" stroke={fg(0.22)} strokeWidth={1} />;
}

/** A wireframe globe turning slowly, with the head office marked. */
function Globe() {
  const reduce = useReducedMotion();
  const phase = useMotionValue(0.4);
  useAnimationFrame((t) => {
    if (!reduce) phase.set(0.4 + t / 9000);
  });
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      <circle cx={200} cy={200} r={R} fill="none" stroke={fg(0.35)} strokeWidth={1.2} />
      {LATS.map((lat) => {
        const rad = (lat * Math.PI) / 180;
        return (
          <ellipse key={lat} cx={200} cy={Math.round(200 - R * Math.sin(rad))} rx={Math.round(R * Math.cos(rad))} ry={Math.round(R * Math.cos(rad) * 0.16)} fill="none" stroke={fg(0.16)} strokeWidth={1} />
        );
      })}
      {Array.from({ length: MERIDIANS }, (_, i) => (
        <Meridian key={i} i={i} phase={phase} />
      ))}
      {/* Victoria Island, roughly: just north of the equator, front of the globe */}
      <g transform="translate(206 186)">
        <circle r={16} fill="none" stroke="var(--color-ai)" strokeWidth={1.5} className={reduce ? "" : "origin-center animate-[ping_2.6s_cubic-bezier(0,0,0.2,1)_infinite] [transform-box:fill-box]"} />
        <circle r={6} fill="var(--color-ai)" />
      </g>
      <text x={228} y={178} fill={fg(0.7)} style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>
        Victoria Island
      </text>
    </svg>
  );
}

export default function Reach() {
  return (
    <section data-nav="dark" className="band relative overflow-hidden bg-ink py-28 text-paper lg:py-40">
      <Grain />
      <div className="wrap relative">
        <Vision />

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-2">
          <div className="mx-auto aspect-square w-full max-w-[460px]">
            <Globe />
          </div>
          <div>
            <Reveal>
              <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.05]">{reach.title}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-[32em] text-lg text-paper/70">{reach.body}</p>
            </Reveal>
            <ul className="mt-9 space-y-4">
              {reach.points.map((pt, i) => (
                <Reveal key={pt} delay={0.12 + i * 0.06}>
                  <li className="flex items-center gap-3.5 text-[16px] text-paper/85">
                    <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-paper/[0.08]">
                      <Check size={15} strokeWidth={2.2} />
                    </span>
                    {pt}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
