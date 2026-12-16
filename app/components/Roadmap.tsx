"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { roadmap } from "../content";
import Grain from "./Grain";
import { Reveal, RiseWords } from "./ui";

/** Counts up to `to` the first time it scrolls into view. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to, reduce]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
    </span>
  );
}

export default function Roadmap() {
  return (
    <section id="roadmap" data-nav="light" className="band relative overflow-hidden bg-paper py-28 text-ink lg:py-36">
      <Grain />
      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <RiseWords text="Where we're headed." className="text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04]" />
          <Reveal delay={0.1}>
            <p className="max-w-[30em] text-lg text-stone lg:justify-self-end">
              Our targets as we build out the business. We&apos;ll report progress against them as we go.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid border-t border-ink/12 md:grid-cols-3">
          {roadmap.map((r, i) => (
            <Reveal key={r.label} delay={i * 0.08} className={`py-10 md:px-8 ${i ? "border-t border-ink/12 md:border-l md:border-t-0" : "md:pl-0"}`}>
              <p className="text-[14px] font-semibold text-stone">{r.label}</p>
              <p className="mt-4 font-display text-[clamp(3.2rem,6vw,5.4rem)] font-bold leading-none tracking-[-0.035em]">
                <CountUp to={r.value} />
              </p>
              <p className="mt-3 font-display text-[1.25rem] font-semibold tracking-[-0.02em]">{r.unit}</p>
              <p className="mt-3 text-[16px] text-stone">{r.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
