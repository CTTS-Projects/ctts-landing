"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** A soft spring for hover motion: quick to follow, settles without a wobble. */
const HOVER_SPRING = { stiffness: 260, damping: 22, mass: 0.6 };

type Tone = "dark" | "light";

/** True on devices with a mouse or trackpad, where hover effects make sense. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine)");
    setFine(mq.matches);
    const on = () => setFine(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return fine;
}

/** Leans an element a little towards the pointer and springs it back on leave. */
function useMagnet<T extends HTMLElement>(pull = 0.22) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const x = useSpring(0, HOVER_SPRING);
  const y = useSpring(0, HOVER_SPRING);
  const on = fine && !reduce;
  const handlers = on
    ? {
        onPointerMove: (e: React.PointerEvent<T>) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - (r.left + r.width / 2)) * pull);
          y.set((e.clientY - (r.top + r.height / 2)) * pull * 1.4);
        },
        onPointerLeave: () => {
          x.set(0);
          y.set(0);
        },
      }
    : {};
  return { style: { x, y }, handlers };
}

/** A call to action: solid on its band, no glow. It leans towards the pointer and the arrow slides through. */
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
  const magnet = useMagnet<HTMLAnchorElement>();
  const solid = tone === "dark" ? "bg-paper text-ink" : "bg-ink text-paper";
  const line = tone === "dark" ? "border border-paper/30 text-paper hover:border-paper/70" : "border border-ink/25 text-ink hover:border-ink/60";
  // The fill that rises on hover: a shade for solid buttons, a faint wash for line buttons.
  const fill = variant === "solid" ? (tone === "dark" ? "bg-paper-2" : "bg-ink-3") : tone === "dark" ? "bg-paper/[0.08]" : "bg-ink/[0.06]";
  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={magnet.style}
      {...magnet.handlers}
      className={`group relative isolate inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-[15px] font-semibold transition-[border-color] duration-500 ease-out-expo ${
        variant === "solid" ? solid : line
      } ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-[650ms] ease-out-expo group-hover:scale-y-100 ${fill}`}
      />
      {children}
      <span className="relative inline-flex h-4 w-4 overflow-hidden">
        <ArrowRight size={16} className="transition-transform duration-[650ms] ease-out-expo group-hover:translate-x-5" />
        <ArrowRight size={16} className="absolute -translate-x-5 transition-transform duration-[650ms] ease-out-expo group-hover:translate-x-0" />
      </span>
    </motion.a>
  );
}

/**
 * A card that tilts a few degrees towards the pointer, with a faint sheen that
 * follows it. Springs back when the pointer leaves.
 */
export function TiltCard({ children, className = "", tilt = 5, as = "article" }: { children: ReactNode; className?: string; tilt?: number; as?: "article" | "div" }) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const rx = useSpring(0, HOVER_SPRING);
  const ry = useSpring(0, HOVER_SPRING);
  const lift = useSpring(0, HOVER_SPRING);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, color-mix(in srgb, currentColor 7%, transparent), transparent 65%)`;
  const on = fine && !reduce;
  const Tag = as === "div" ? motion.div : motion.article;
  return (
    <Tag
      style={{ rotateX: rx, rotateY: ry, y: lift, transformPerspective: 1000 }}
      onPointerMove={
        on
          ? (e: React.PointerEvent<HTMLElement>) => {
              const r = e.currentTarget.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width;
              const py = (e.clientY - r.top) / r.height;
              ry.set((px - 0.5) * tilt * 2);
              rx.set(-(py - 0.5) * tilt * 2);
              lift.set(-6);
              mx.set(px * 100);
              my.set(py * 100);
            }
          : undefined
      }
      onPointerLeave={
        on
          ? () => {
              rx.set(0);
              ry.set(0);
              lift.set(0);
            }
          : undefined
      }
      className={`group relative isolate ${className}`}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundImage: sheen }}
      />
      {children}
    </Tag>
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
          // The space sits outside the masked word: inside an inline-block it would be trimmed.
          <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
              <motion.span
                className="inline-block"
                variants={{ hide: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: EASE } } }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}

/**
 * Runs `draw` every animation frame while the canvas is on screen, and pauses
 * when it scrolls away or the tab is hidden. With reduced motion it draws one
 * still frame. Redraws when the theme changes, since colours come from tokens.
 */
export function useCanvasLoop(
  ref: React.RefObject<HTMLCanvasElement | null>,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  maxDpr = 2,
) {
  const reduce = useReducedMotion();
  const drawRef = useRef(draw);
  useEffect(() => {
    drawRef.current = draw;
  });
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    const t0 = performance.now();
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      drawRef.current(ctx, w, h, reduce ? 0 : (now - t0) / 1000);
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => {
      size();
      start();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVis = () => {
      if (!document.hidden && visible) start();
    };
    document.addEventListener("visibilitychange", onVis);
    const mo = new MutationObserver(start);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ref, reduce, maxDpr]);
}

/** Reads a theme colour token from an element, e.g. "--color-paper". */
export function readToken(el: Element, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim() || "#ffffff";
}
