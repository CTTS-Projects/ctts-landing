"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, ChartLine, Landmark, type LucideIcon } from "lucide-react";
import { audiences, mailto } from "../content";
import Grain from "./Grain";
import { EASE, RiseWords, TiltCard } from "./ui";

const ICONS: LucideIcon[] = [Building2, Landmark, ChartLine];

export default function Audiences() {
  const reduce = useReducedMotion();
  return (
    <section id="serve" data-nav="light" className="band relative overflow-hidden bg-paper-2 py-28 text-ink lg:py-36">
      <Grain />
      <div className="wrap relative">
        <RiseWords text="Built for SMEs, fintechs and traders." className="max-w-[13em] text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]" />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={a.name}
                className="flex"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              >
              <TiltCard className="flex w-full flex-col overflow-hidden rounded-[20px] border border-ink/12 bg-paper p-8 transition-[border-color] duration-500 ease-out-expo hover:border-ink/30">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-paper transition-transform duration-[650ms] ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="mt-8 text-[1.75rem] font-bold leading-tight">{a.name}</h3>
                <p className="mt-3 text-[16px] text-ink/70">{a.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {a.points.map((pt) => (
                    <li key={pt} className="rounded-full border border-ink/15 px-3 py-1 text-[13px] font-medium text-ink/80">
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href={mailto(`Enquiry for ${a.name}`)}
                  className="mt-auto inline-flex items-center gap-1.5 pt-10 text-[15px] font-semibold text-ink"
                >
                  <span className="link-u">Talk to us</span>
                  <ArrowUpRight size={17} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
