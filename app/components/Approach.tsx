"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { DraftingCompass, RefreshCw, Rocket, Search, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { approach, mailto } from "../content";
import { Button, Reveal, RiseWords } from "./ui";

const ICONS: LucideIcon[] = [Search, DraftingCompass, Rocket, RefreshCw];

function Step({ i, line }: { i: number; line: MotionValue<number> }) {
  const s = approach[i];
  const Icon = ICONS[i];
  const at = i / (approach.length - 1);
  const on = useTransform(line, [Math.max(0, at - 0.04), at + 0.02], [0, 1], { clamp: true });
  // Mixed from the band's tokens, so the fill follows the theme.
  const bg = useTransform(on, (v) => `color-mix(in srgb, var(--color-ink) ${Math.round(v * 100)}%, var(--color-paper))`);
  const fg = useTransform(on, (v) => `color-mix(in srgb, var(--color-paper) ${Math.round(v * 100)}%, var(--color-ink))`);
  return (
    <li className="relative">
      <motion.div
        className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-ink/20 transition-transform duration-500 ease-out-expo hover:scale-110"
        style={{ backgroundColor: bg, color: fg }}
      >
        <Icon size={22} strokeWidth={1.6} />
      </motion.div>
      <p className="mt-6 text-[13px] font-medium text-stone">Step {i + 1}</p>
      <h3 className="mt-1 text-[1.45rem] font-semibold leading-tight">{s.title}</h3>
      <p className="mt-2 max-w-[22em] text-[16px] text-ink/70">{s.body}</p>
    </li>
  );
}

export default function Approach() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const done = useTransform(line, [0.92, 1], [0, 1]);

  return (
    <section id="approach" data-nav="light" className="band relative bg-paper py-28 text-ink lg:py-36">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <RiseWords text="From first conversation to running in production." className="max-w-[14em] text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]" />
          <Reveal delay={0.1}>
            <p className="max-w-[30em] text-lg text-ink/70 lg:justify-self-end">
              Whether you start with an idea or a business that's already running, the path is the same: understand first, then build what
              fits, then keep it working.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* the connecting line fills as you scroll */}
          <div className="absolute left-7 right-7 top-7 hidden h-px overflow-hidden bg-ink/15 lg:block" aria-hidden>
            <motion.div className="h-full origin-left bg-ink" style={{ scaleX: line }} />
            {/* once the line is drawn, a short bright run keeps travelling along it */}
            <motion.div className="absolute inset-0" style={{ opacity: done }}>
              <span className="absolute inset-y-0 left-0 w-[12%] animate-[travel_4.5s_cubic-bezier(0.65,0,0.35,1)_infinite] bg-gradient-to-r from-transparent via-ai to-transparent" />
            </motion.div>
          </div>
          {approach.map((_, i) => (
            <Step key={i} i={i} line={line} />
          ))}
        </ol>

        <Reveal className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/15 pt-10">
          <p className="text-[clamp(1.2rem,2vw,1.5rem)] font-display font-semibold tracking-[-0.02em]">Start with a conversation about your goals.</p>
          <Button href={mailto("Consultation request")} tone="light">
            Book a consultation
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
