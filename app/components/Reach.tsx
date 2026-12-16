"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reach, vision } from "../content";
import GlobeMark from "./GlobeMark";
import Grain from "./Grain";
import { Reveal } from "./ui";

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
    <p ref={ref} className="relative max-w-[22em] font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.035em]">
      {words.map((w, i) => (
        <Word key={i} w={w} i={i} n={words.length} p={p} />
      ))}
    </p>
  );
}

const HQ_ZONE = "Africa/Lagos";

/** The time at head office and where the visitor is, ticking. */
function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  const [here, setHere] = useState("");
  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    setHere(zone === HQ_ZONE ? "same as ours" : (zone.split("/").pop()?.replace(/_/g, " ") ?? ""));
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = (timeZone?: string) =>
    now ? new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZone }).format(now) : "--:--:--";
  const rows = [
    { label: "Victoria Island, our HQ", value: time(HQ_ZONE) },
    { label: here ? `Your time, ${here}` : "Your time", value: time() },
  ];
  return (
    <div className="mt-10 grid max-w-[460px] divide-y divide-paper/10 rounded-2xl border border-paper/12">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between gap-6 px-5 py-4">
          <span className="text-[14px] text-paper/70">{r.label}</span>
          <span className="font-mono text-[17px] tabular-nums tracking-tight text-paper" suppressHydrationWarning>
            {r.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Reach() {
  return (
    <section id="reach" data-nav="dark" className="band relative overflow-hidden bg-ink py-28 text-paper lg:py-40">
      <Grain />
      <div className="wrap relative">
        <Vision />

        <div className="mt-20 grid items-center gap-14 lg:mt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="mx-auto w-full max-w-[620px]">
            <GlobeMark />
          </div>
          <div>
            <Reveal>
              <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.03em]">{reach.title}</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-[32em] text-lg text-paper/80">{reach.body}</p>
            </Reveal>
            <ul className="mt-9 space-y-4">
              {reach.points.map((pt, i) => (
                <Reveal key={pt} delay={0.12 + i * 0.06}>
                  <li className="flex items-center gap-3.5 text-[16px] text-paper/90">
                    <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-paper/20">
                      <Check size={14} strokeWidth={2.4} />
                    </span>
                    {pt}
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.3}>
              <Clocks />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
