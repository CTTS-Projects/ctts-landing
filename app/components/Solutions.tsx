"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { areas, expertise, mailto, type AreaKey } from "../content";
import Grain from "./Grain";
import { AiArt, EnterpriseArt, FintechArt, SoftwareArt, StartupArt, TradeArt } from "./PillarArt";
import { AREA_ICON as ICON, TONE_BG, TONE_TEXT } from "./pillarIcons";
import { Button, EASE, Reveal, RiseWords } from "./ui";

type Art = (props: { p: MotionValue<number> }) => React.ReactElement;
const ART: Record<AreaKey, Art> = {
  ai: AiArt,
  software: SoftwareArt,
  fintech: FintechArt,
  markets: TradeArt,
  enterprise: EnterpriseArt,
  startups: StartupArt,
};

const N = areas.length;
/** Scroll length of each area on the pinned stage. */
const STEP_VH = 85;

function AreaCopy({ i }: { i: number }) {
  const a = areas[i];
  const Icon = ICON[a.key];
  return (
    <div>
      <div className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-paper/12 bg-paper/[0.05] ${TONE_TEXT[a.tone]}`}>
        <Icon size={24} strokeWidth={1.6} />
      </div>
      <h3 className="text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.03em]">{a.name}</h3>
      <p className="mt-4 max-w-[30em] text-lg text-paper/80">{a.lead}</p>
      {a.markets ? (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Markets">
          {a.markets.map((m) => (
            <li key={m} className="rounded-full border border-paper/20 px-3 py-1 text-[13px] font-semibold text-paper/85">
              {m}
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="mt-8 space-y-3.5">
        {a.points.map((pt) => (
          <li key={pt} className="flex gap-3.5 text-[16px] text-paper/90">
            <span className="mt-[0.8em] h-px w-3.5 flex-none bg-paper/50" />
            {pt}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href={mailto(a.cta.replace("Talk to us about", "Enquiry:"))}>{a.cta}</Button>
        {a.note ? <span className="max-w-[22em] text-[13px] text-paper/60">{a.note}</span> : null}
      </div>
    </div>
  );
}

/** Desktop: the stage pins while the six areas scroll through it. */
function PinnedStage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: g } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${N * STEP_VH}vh` }}>
      {areas.map((a, i) => (
        <span key={a.key} id={a.key} className="absolute left-0" style={{ top: `${i * STEP_VH}vh` }} aria-hidden />
      ))}
      <div className="sticky top-0 flex h-screen items-center">
        <div className="wrap grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-16">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-10">
            <Steps g={g} />
            <div className="relative min-h-[540px]">
              {areas.map((a, i) => (
                <Layer key={a.key} g={g} i={i} className="absolute inset-0 flex items-center">
                  <AreaCopy i={i} />
                </Layer>
              ))}
            </div>
          </div>
          <div className="relative mx-auto aspect-[52/54] w-full max-w-[620px]">
            {areas.map((a, i) => (
              <Layer key={a.key} g={g} i={i} className="absolute inset-0" lift={0}>
                <LocalArt g={g} i={i} Art={ART[a.key]} />
              </Layer>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shows step i while the scroll is inside it, crossfading at the edges. */
function Layer({ g, i, children, className, lift = 30 }: { g: MotionValue<number>; i: number; children: React.ReactNode; className: string; lift?: number }) {
  const a = i / N;
  const b = (i + 1) / N;
  const f = 0.02;
  const opacity = useTransform(g, i === 0 ? [0, b - f, b + f] : i === N - 1 ? [a - f, a + f, 1] : [a - f, a + f, b - f, b + f], i === 0 ? [1, 1, 0] : i === N - 1 ? [0, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(g, [a - f, a + f], [lift, 0]);
  const pe = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));
  return (
    <motion.div className={className} style={{ opacity, y: i === 0 ? 0 : y, pointerEvents: pe }}>
      {children}
    </motion.div>
  );
}

function LocalArt({ g, i, Art }: { g: MotionValue<number>; i: number; Art: Art }) {
  const p = useTransform(g, [i / N, (i + 0.85) / N], [0, 1], { clamp: true });
  return <Art p={p} />;
}

/** The vertical index: each area's bar fills in its accent as you scroll through it. */
function Steps({ g }: { g: MotionValue<number> }) {
  return (
    <ol className="flex flex-col gap-2.5 pt-2">
      {areas.map((a, i) => (
        <StepBar key={a.key} g={g} i={i} />
      ))}
    </ol>
  );
}

function StepBar({ g, i }: { g: MotionValue<number>; i: number }) {
  const a = areas[i];
  const fill = useTransform(g, [i / N, (i + 1) / N], [0, 1], { clamp: true });
  const active = useTransform(g, (v) => (v >= i / N - 0.001 && (v < (i + 1) / N || i === N - 1) ? 1 : 0.4));
  return (
    <li>
      <a href={`#${a.key}`} className="group flex items-center gap-3">
        <span className="relative block h-11 w-[3px] overflow-hidden rounded-full bg-paper/20">
          <motion.span className={`absolute inset-x-0 top-0 h-full origin-top ${TONE_BG[a.tone]}`} style={{ scaleY: fill }} />
        </span>
        <motion.span className="w-24 text-[14px] font-semibold text-paper" style={{ opacity: active }}>
          {a.short}
        </motion.span>
      </a>
    </li>
  );
}

/** Phones and tablets: each area in turn, its drawing played as it scrolls into view. */
function Stacked() {
  return (
    <div className="space-y-24 lg:hidden">
      {areas.map((a, i) => (
        <StackedItem key={a.key} i={i} />
      ))}
    </div>
  );
}

function StackedItem({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const key = areas[i].key;
  const Art = ART[key];
  return (
    <div ref={ref} id={`${key}-m`} className="relative grid gap-8">
      <div className="mx-auto aspect-[52/54] w-full max-w-[420px]">
        <Art p={p} />
      </div>
      <AreaCopy i={i} />
    </div>
  );
}

/** The sectors we build for, arriving one after another. */
function Sectors() {
  const reduce = useReducedMotion();
  return (
    <ul className="mt-8 flex flex-wrap gap-2" aria-label="Sectors">
      {expertise.sectors.map((s, i) => (
        <motion.li
          key={s}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.07 }}
          className="rounded-full border border-paper/20 px-3.5 py-1.5 text-[14px] font-medium text-paper/85"
        >
          {s}
        </motion.li>
      ))}
    </ul>
  );
}

export default function Solutions() {
  return (
    <section id="solutions" data-nav="dark" className="relative bg-ink-2 text-paper">
      <Grain />
      <div className="band relative pb-8 pt-28 lg:pb-0 lg:pt-36">
        <div className="wrap">
          <RiseWords text={expertise.title} className="max-w-[15em] text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[38em] text-lg text-paper/75">{expertise.body}</p>
          </Reveal>
          <Sectors />
        </div>
      </div>
      <div className="band relative pb-28 lg:pb-0">
        <Stacked />
      </div>
      <div className="band relative">
        <PinnedStage />
      </div>
    </section>
  );
}
