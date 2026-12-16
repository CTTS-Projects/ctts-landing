"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { closing, EMAIL, mailto, areas } from "../content";
import Grain from "./Grain";
import { Mark } from "./Mark";
import { AREA_ICON } from "./pillarIcons";
import { Button, Reveal, RiseWords } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: the address is on screen to select
    }
  };

  return (
    <section id="contact" data-nav="dark" className="band relative overflow-hidden bg-ink pb-20 pt-28 text-paper lg:pb-24 lg:pt-40">
      <Grain />
      <div aria-hidden className="pointer-events-none absolute -right-[8%] top-1/2 hidden w-[36vw] max-w-[560px] -translate-y-1/2 text-paper/[0.06] lg:block">
        <div className="bob" style={{ animationDuration: "11s" }}>
          <Mark className="h-auto w-full" />
        </div>
      </div>
      <div className="wrap relative">
        <RiseWords text="Tell us what you're building." className="max-w-[11em] text-[clamp(2.6rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-[-0.04em]" />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[32em] text-lg text-paper/80">
            {closing} Email us a line about your business or your idea, and we&apos;ll set up a consultation with the right people from our
            team.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={mailto("Consultation request")}>Book a consultation</Button>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-12 items-center gap-2.5 rounded-full border border-paper/30 px-6 text-[15px] font-semibold transition-[border-color,background-color] duration-500 ease-out-expo hover:border-paper/70 hover:bg-paper/[0.06]"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : EMAIL}
          </button>
        </Reveal>

        <Reveal delay={0.26} className="mt-14">
          <p className="text-[14px] font-medium text-paper/60">Or start with one area</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {areas.map((p) => {
              const Icon = AREA_ICON[p.key];
              return (
              <li key={p.key}>
                <a
                  href={mailto(`Enquiry: ${p.name}`)}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-paper/12 bg-paper/[0.05] px-4 py-2.5 text-[14px] font-medium text-paper/90 transition-[background-color,border-color] duration-500 ease-out-expo hover:border-paper/30 hover:bg-paper/[0.1]"
                >
                  <Icon size={16} strokeWidth={1.7} className="text-paper/60 transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110" />
                  {p.name}
                </a>
              </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
