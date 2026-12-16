"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { Activity, Cpu, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import { hero, mailto, tagline } from "../content";
import Grain from "./Grain";
import HeroField from "./HeroField";
import { HeroMark } from "./Mark";
import { TONE_BG } from "./pillarIcons";
import { Button, EASE, RiseWords } from "./ui";

/** A small sparkline that draws itself on a loop. */
function Spark() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 64 20" className="h-5 w-16" aria-hidden>
      <motion.path
        d="M1 16 L9 13 L16 14 L24 8 L31 10 L39 5 L47 7 L55 3 L63 4"
        fill="none"
        stroke="var(--color-fin)"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={reduce ? undefined : { pathLength: [0, 1, 1] }}
        transition={{ duration: 4.5, times: [0, 0.55, 1], repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/** A bar that fills, holds, and starts again, like a job running. */
function Progress() {
  const reduce = useReducedMotion();
  return (
    <span className="relative block h-1 w-16 overflow-hidden rounded-full bg-paper/15">
      <motion.span
        className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-ai"
        initial={reduce ? false : { scaleX: 0 }}
        animate={reduce ? undefined : { scaleX: [0, 1, 1] }}
        transition={{ duration: 3.6, times: [0, 0.7, 1], repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  );
}

/** Three small status cards drifting around the mark. Illustrative, not live data. */
const CHIPS = [
  { icon: Cpu, colour: "text-ai", label: "Agent running", extra: <Progress />, pos: "left-[-8%] top-[10%]", delay: 0 },
  { icon: Layers, colour: "text-tech", label: "Platform deployed", extra: null, pos: "right-[-2%] top-[46%]", delay: 1.2 },
  { icon: Activity, colour: "text-fin", label: "Risk check passed", extra: <Spark />, pos: "left-[-2%] bottom-[6%]", delay: 2.4 },
];

function Chips() {
  const reduce = useReducedMotion();
  // The cards drift a little against the pointer, so the mark seems to sit deeper.
  const x = useSpring(0, { stiffness: 60, damping: 20 });
  const y = useSpring(0, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (reduce) return;
    const on = (e: PointerEvent) => {
      x.set((e.clientX / innerWidth - 0.5) * -18);
      y.set((e.clientY / innerHeight - 0.5) * -14);
    };
    addEventListener("pointermove", on, { passive: true });
    return () => removeEventListener("pointermove", on);
  }, [reduce, x, y]);
  return (
    <motion.div className="pointer-events-none absolute inset-0 hidden sm:block" style={{ x, y }} aria-hidden>
      {CHIPS.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.div
            key={c.label}
            className={`absolute ${c.pos}`}
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 2 + i * 0.18 }}
          >
            <div className="bob" style={{ animationDelay: `${-c.delay}s`, animationDuration: `${7 + i}s` }}>
              <div className="flex items-center gap-3 rounded-xl border border-paper/12 bg-ink-2/80 px-3.5 py-2.5 backdrop-blur-md">
                <Icon size={16} strokeWidth={1.8} className={c.colour} />
                <span className="text-[12.5px] font-semibold text-paper/90">{c.label}</span>
                {c.extra}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/**
 * "Technology. Artificial Intelligence. Financial Innovation." Each word takes its turn in
 * full colour with its accent underline gliding across; all three stay lit for reduced motion.
 */
function Tagline({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(-1);
  useEffect(() => {
    if (reduce) return;
    let i = -1;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setOn((i = 0));
      timer = setInterval(() => setOn((i = (i + 1) % tagline.length)), 2600);
    }, delay * 1000 + 400);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [reduce, delay]);
  return (
    <p className="mt-7 flex flex-wrap gap-x-[0.45em] gap-y-1 font-display text-[clamp(1.2rem,2.1vw,1.7rem)] font-semibold tracking-[-0.02em]">
      {tagline.map((t, k) => (
        <motion.span
          key={t.word}
          className="relative pb-2"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + k * 0.12 }}
        >
          <span className={`transition-colors duration-700 ${reduce || on === k ? "text-paper" : "text-paper/45"}`}>{t.word}</span>
          {on === k && !reduce ? (
            <motion.span layoutId="tagline-underline" className={`absolute inset-x-0 bottom-0 h-[3px] rounded-full ${TONE_BG[t.tone]}`} transition={{ duration: 0.9, ease: EASE }} />
          ) : null}
        </motion.span>
      ))}
    </p>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease: EASE, delay } });

  return (
    <section id="top" data-nav="dark" className="band relative overflow-hidden bg-ink pb-20 pt-32 text-paper lg:min-h-[100svh] lg:pb-16 lg:pt-36">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_35%,black,transparent_65%)]" aria-hidden />
      {/* the field fades under the copy on the left so it never crosses the words */}
      <HeroField className="absolute inset-x-0 bottom-0 h-[62%] w-full [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_45%),linear-gradient(to_right,rgb(0_0_0/0.3),rgb(0_0_0/0.45)_40%,black_70%)]" />
      <Grain />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <RiseWords
            as="h1"
            onLoad
            delay={0.15}
            text={hero.title}
            className="max-w-[12em] text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.035em]"
          />
          <Tagline delay={0.6} />
          <motion.p {...fade(0.85)} className="mt-6 max-w-[34em] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-paper/80">
            {hero.body}
          </motion.p>
          <motion.div {...fade(1)} className="mt-10 flex flex-wrap gap-3">
            <Button href={mailto("Consultation request")}>Book a consultation</Button>
            <Button href="#work" variant="line">
              See our work
            </Button>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <HeroMark />
          <Chips />
        </div>
      </div>
    </section>
  );
}
