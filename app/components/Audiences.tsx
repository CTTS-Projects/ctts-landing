"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, ChartLine, Landmark, type LucideIcon } from "lucide-react";
import { audiences, mailto } from "../content";
import Grain from "./Grain";
import { EASE, RiseWords } from "./ui";

const ICONS: LucideIcon[] = [Building2, Landmark, ChartLine];

export default function Audiences() {
  const reduce = useReducedMotion();
  return (
    <section id="serve" data-nav="light" className="band relative overflow-hidden bg-paper-2 py-28 text-ink lg:py-36">
      <Grain />
      <div className="wrap relative">
        <RiseWords text="Built for SMEs, fintechs and investors." className="max-w-[13em] text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.04]" />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {audiences.map((a, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={a.name}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
                className="group flex flex-col rounded-[28px] border border-ink/10 bg-paper p-8 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-ink/25"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper">
                  <Icon size={22} strokeWidth={1.6} />
                </div>
                <h3 className="mt-8 text-[1.75rem] font-bold leading-tight">{a.name}</h3>
                <p className="mt-3 text-[16px] text-stone">{a.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {a.points.map((pt) => (
                    <li key={pt} className="rounded-full border border-ink/12 px-3 py-1 text-[13px] font-medium text-ink/75">
                      {pt}
                    </li>
                  ))}
                </ul>
                <a
                  href={mailto(`Enquiry for ${a.name}`)}
                  className="mt-auto inline-flex items-center gap-1.5 pt-10 text-[15px] font-semibold text-ink"
                >
                  Talk to us
                  <ArrowUpRight size={17} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
