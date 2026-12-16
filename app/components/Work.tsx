"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { mailto, work } from "../content";
import Grain from "./Grain";
import { Button, Reveal, RiseWords } from "./ui";

type Item = (typeof work)[number];

/** The live site in a browser window, with its phone view leaning in front. */
function Devices({ item, drift, priority }: { item: Item; drift: MotionValue<number>; priority?: boolean }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${item.name} (opens in a new tab)`}
      className="group/dev relative block pb-[8%] pr-[7%]"
    >
      <div className="overflow-hidden rounded-[14px] border border-paper/15 bg-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.55)]">
        <div className="flex h-9 items-center gap-3 border-b border-paper/10 bg-ink-2 px-3.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full border border-paper/25" />
            <i className="h-2.5 w-2.5 rounded-full border border-paper/25" />
            <i className="h-2.5 w-2.5 rounded-full border border-paper/25" />
          </span>
          <span className="mx-auto inline-flex h-6 items-center gap-1.5 rounded-md bg-paper/[0.07] px-3 font-mono text-[11px] text-paper/70">
            <Lock size={10} strokeWidth={2.2} />
            {item.domain}
          </span>
          <span className="w-[42px]" aria-hidden />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={item.shot}
            alt={`${item.name} home page`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 720px, 92vw"
            className="object-cover object-top transition-transform duration-[1200ms] ease-out-expo group-hover/dev:scale-[1.035]"
          />
        </div>
      </div>
      <motion.div
        style={{ y: drift }}
        className="absolute bottom-0 right-0 w-[24%] overflow-hidden rounded-[18px] border-[3px] border-ink-3 bg-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)]"
      >
        <div className="relative aspect-[390/844]">
          <Image src={item.phone} alt={`${item.name} on a phone`} fill sizes="(min-width: 1024px) 180px, 24vw" className="object-cover object-top" />
        </div>
      </motion.div>
    </a>
  );
}

function Card({ item, i, n, stack }: { item: Item; i: number; n: number; stack: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // As later cards slide over, earlier ones settle back a little.
  // Card i pins at i/(n-1) of the stack's scroll and is covered by the next at (i+1)/(n-1).
  const span = Math.max(1, n - 1);
  const scale = useTransform(stack, [i / span, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(stack, [(i + 0.45) / span, (i + 1) / span], [0, i === n - 1 ? 0 : 0.4]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -40]);
  return (
    <div ref={ref} className="lg:sticky lg:flex lg:h-screen lg:items-center" style={{ top: 0 }}>
      <motion.article
        style={reduce ? undefined : { scale, marginTop: `calc(${i} * 22px)` }}
        className="relative w-full origin-top overflow-hidden rounded-[24px] border border-paper/12 bg-ink-2 p-6 sm:p-9 lg:p-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-paper/60">{item.kind}</p>
            <h3 className="mt-4 text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.035em]">{item.name}</h3>
            <p className="mt-4 max-w-[28em] text-[17px] text-paper/80">{item.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <li key={t} className="rounded-full border border-paper/15 px-3 py-1 text-[13px] font-medium text-paper/80">
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-1.5 text-[15px] font-semibold text-paper"
            >
              <span className="link-u">Visit {item.domain}</span>
              <ArrowUpRight size={17} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <Devices item={item} drift={drift} priority={i === 0} />
        </div>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: reduce ? 0 : dim }} />
      </motion.article>
    </div>
  );
}

export default function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  return (
    <section id="work" data-nav="dark" className="relative bg-ink text-paper">
      <Grain />
      <div className="band relative pt-28 lg:pt-40">
        <div className="wrap grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <RiseWords text="Products we've built and launched." className="max-w-[12em] text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]" />
          <Reveal delay={0.1}>
            <p className="max-w-[30em] text-lg text-paper/75 lg:justify-self-end">
              A few of the products and sites our team has designed, built and shipped. Each one is live, so have a look.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={stackRef} className="band relative mt-14 lg:mt-0">
        <div className="wrap space-y-6 lg:space-y-0">
          {work.map((item, i) => (
            <Card key={item.name} item={item} i={i} n={work.length} stack={scrollYProgress} />
          ))}
        </div>
      </div>

      <div className="band relative pb-28 pt-24 text-center lg:pb-36 lg:pt-20">
        <div className="wrap">
          <RiseWords text="And much more…" className="mx-auto text-[clamp(2.8rem,8vw,7rem)] font-bold leading-none tracking-[-0.045em]" />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[34em] text-lg text-paper/75">
              Tell us what you&apos;re building, and we&apos;ll show you how we&apos;d approach it.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 flex justify-center">
            <Button href={mailto("New project")}>Start a project</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
