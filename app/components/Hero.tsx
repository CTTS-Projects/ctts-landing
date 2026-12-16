"use client";

import { motion, useReducedMotion } from "framer-motion";
import { mailto, pillars } from "../content";
import Grain from "./Grain";
import { HeroMark } from "./Mark";
import { PILLAR_ICON } from "./pillarIcons";
import { Button, EASE, RiseWords } from "./ui";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease: EASE, delay } });

  return (
    <section id="top" data-nav="dark" className="band relative overflow-hidden bg-ink pb-20 pt-32 text-paper lg:min-h-[100svh] lg:pb-16 lg:pt-36">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_45%,black,transparent_70%)]" aria-hidden />
      <Grain />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <RiseWords
            as="h1"
            onLoad
            delay={0.15}
            text="Bridging tech and trading with intelligence you can act on."
            className="max-w-[13em] text-[clamp(2.6rem,6.2vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.03em]"
          />
          <motion.p {...fade(0.7)} className="mt-7 max-w-[34em] text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-paper/70">
            CTTS builds AI automation, cybersecurity and digital-currency insight for SMEs, fintechs and investors, so you can move faster
            without taking on more risk.
          </motion.p>
          <motion.div {...fade(0.85)} className="mt-10 flex flex-wrap gap-3">
            <Button href={mailto("Consultation request")}>Book a consultation</Button>
            <Button href="#solutions" variant="line">
              Explore solutions
            </Button>
          </motion.div>

          <motion.ul {...fade(1.05)} className="mt-14 flex flex-wrap gap-x-7 gap-y-3 border-t border-paper/10 pt-6">
            {pillars.map((p) => {
              const Icon = PILLAR_ICON[p.key];
              return (
              <li key={p.key}>
                <a
                  href={`#${p.key}`}
                  onClick={(e) => {
                    // Phones show the stacked layout, whose anchors end in -m.
                    if (window.innerWidth >= 1024) return;
                    e.preventDefault();
                    document.getElementById(`${p.key}-m`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
                  }}
                  className="group inline-flex items-center gap-2.5 text-[14px] font-medium text-paper/65 transition-colors hover:text-paper"
                >
                  <Icon size={16} strokeWidth={1.7} className="text-paper/40 transition-colors group-hover:text-paper" />
                  {p.name}
                </a>
              </li>
              );
            })}
          </motion.ul>
        </div>

        <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
          <HeroMark />
        </div>
      </div>
    </section>
  );
}
