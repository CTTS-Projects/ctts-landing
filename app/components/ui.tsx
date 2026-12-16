"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

type Tone = "dark" | "light";

/** A call to action: solid on its band, no glow. The arrow slides on hover. */
export function Button({
  href,
  children,
  tone = "dark",
  variant = "solid",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  variant?: "solid" | "line";
  external?: boolean;
  className?: string;
}) {
  const solid =
    tone === "dark" ? "bg-paper text-ink hover:bg-paper-2" : "bg-ink text-paper hover:bg-ink-3";
  const line =
    tone === "dark"
      ? "border border-paper/25 text-paper hover:border-paper/60"
      : "border border-ink/20 text-ink hover:border-ink/50";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition-colors duration-300 ${
        variant === "solid" ? solid : line
      } ${className}`}
    >
      {children}
      <span className="relative inline-flex h-4 w-4 overflow-hidden">
        <ArrowRight size={16} className="transition-transform duration-500 ease-out-expo group-hover:translate-x-5" />
        <ArrowRight size={16} className="absolute -translate-x-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
      </span>
    </a>
  );
}

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, delay = 0, y = 24, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** A heading whose words rise out of a mask, one after another. */
export function RiseWords({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  onLoad = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  /** Animate on page load instead of on scroll. */
  onLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag className={className} aria-label={text}>
      <motion.span initial={reduce ? false : "hide"} {...trigger} transition={{ staggerChildren: 0.06, delayChildren: delay }} aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: EASE } } }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
