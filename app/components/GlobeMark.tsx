"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { LAND_ROWS } from "./landDots";
import { MARK, MARK_TRANSFORM } from "./markPaths";
import { readToken, useCanvasLoop } from "./ui";

// The CTTS mark as the world: the C holds a dotted Earth that sways gently,
// with routes pulsing out from the head office. The mark's own circle has its
// centre at (596, 596) in a 1192-unit square, so the globe sits exactly inside.

const BOX = 1192;
const C0 = 596;
const GLOBE_R = 452;
const D = Math.PI / 180;

const HQ: [number, number] = [6.43, 3.42]; // Victoria Island
/** Route ends, spread across the continents. Unlabelled: they show reach, not offices. */
const ENDS: [number, number][] = [
  [51.5, -0.12],
  [40.7, -74],
  [25.2, 55.3],
  [-26.2, 28],
  [1.35, 103.8],
  [-23.5, -46.6],
  [19.1, 72.9],
  [-1.3, 36.8],
  [50.1, 8.7],
  [43.7, -79.4],
];

const vec = (lat: number, lon: number) => [Math.cos(lat * D) * Math.cos(lon * D), Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D)];

// Land dots as unit vectors, unpacked once.
let LAND: Float32Array | null = null;
function land() {
  if (LAND) return LAND;
  const out: number[] = [];
  for (const row of LAND_ROWS) {
    const [lat, n, ...runs] = row;
    const step = 360 / n;
    for (let k = 0; k < runs.length; k += 2) {
      for (let i = runs[k]; i < runs[k] + runs[k + 1]; i++) out.push(...vec(lat, -180 + i * step));
    }
  }
  LAND = new Float32Array(out);
  return LAND;
}

// Each route as points along the great circle, lifted off the surface towards the middle.
const SAMPLES = 44;
const ROUTES = ENDS.map(([lat, lon]) => {
  const a = vec(...HQ);
  const b = vec(lat, lon);
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const om = Math.acos(Math.min(1, Math.max(-1, dot)));
  const lift = Math.min(0.16, om * 0.12);
  const pts = new Float32Array(SAMPLES * 3);
  for (let s = 0; s < SAMPLES; s++) {
    const t = s / (SAMPLES - 1);
    const ka = Math.sin((1 - t) * om) / Math.sin(om);
    const kb = Math.sin(t * om) / Math.sin(om);
    const h = 1 + lift * Math.sin(Math.PI * t);
    for (let j = 0; j < 3; j++) pts[s * 3 + j] = (a[j] * ka + b[j] * kb) * h;
  }
  return pts;
});

const PERIOD = 6.5;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

export default function GlobeMark() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const colours = useRef({ stamp: "", ink: "#fff", acc: ["#38b8ff", "#5d8bff", "#ff4f6d"] });

  // Scrolling in, the mark's steps give way to the world.
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "center 55%"] });
  const steps = useTransform(scrollYProgress, [0.25, 0.7], [1, 0]);
  const stepsScale = useTransform(scrollYProgress, [0.25, 0.7], [1, 0.7]);
  const reveal = useTransform(scrollYProgress, [0.35, 0.95], [0, 1]);

  useCanvasLoop(canvas, (ctx, w, hgt, t) => {
    const el = canvas.current;
    if (!el) return;
    const theme = document.documentElement.dataset.theme ?? "dark";
    if (colours.current.stamp !== theme) {
      colours.current = {
        stamp: theme,
        ink: readToken(el, "--color-paper"),
        acc: [readToken(el, "--color-ai"), readToken(el, "--color-sec"), readToken(el, "--color-trade")],
      };
    }
    const { ink, acc } = colours.current;
    const show = reduce ? 1 : reveal.get();
    const k = Math.min(w, hgt) / BOX;
    const cx = C0 * k;
    const cy = C0 * k;
    const R = GLOBE_R * k;

    // A gentle sway that keeps the head office in view.
    const lam = (8 + 32 * Math.sin((t * 2 * Math.PI) / 44)) * D;
    const phi = 14 * D;
    const cl = Math.cos(lam), sl = Math.sin(lam), cp = Math.cos(phi), sp = Math.sin(phi);
    const project = (x: number, y: number, z: number) => {
      const x1 = x * cl + y * sl;
      const y1 = -x * sl + y * cl;
      return [x1 * cp + z * sp, y1, -x1 * sp + z * cp] as const; // depth, right, up
    };

    // the globe's body: a faint disc and rim
    ctx.globalAlpha = show;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.035 * show;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.22 * show;
    ctx.stroke();

    // land: the far side faintly through the glass, then the near side by depth
    const L = land();
    const dr = Math.max(0.85, R * 0.0072);
    const BUCKETS = 7;
    const paths: Path2D[] = Array.from({ length: BUCKETS + 1 }, () => new Path2D());
    for (let i = 0; i < L.length; i += 3) {
      const [d, r, u] = project(L[i], L[i + 1], L[i + 2]);
      const px = cx + r * R;
      const py = cy - u * R;
      if (d < 0) {
        paths[0].rect(px - dr * 0.35, py - dr * 0.35, dr * 0.7, dr * 0.7);
      } else {
        const b = 1 + Math.min(BUCKETS - 1, Math.floor(d * BUCKETS));
        paths[b].moveTo(px + dr, py);
        paths[b].arc(px, py, dr, 0, Math.PI * 2);
      }
    }
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.08 * show;
    ctx.fill(paths[0]);
    for (let b = 1; b <= BUCKETS; b++) {
      ctx.globalAlpha = (0.2 + 0.75 * ((b - 0.5) / BUCKETS) ** 0.8) * show;
      ctx.fill(paths[b]);
    }

    // routes from the head office
    // Only the near side: lifted points behind the rim would loop around outside the globe.
    const vis = (d: number) => d > 0.02;
    ROUTES.forEach((pts, i) => {
      const P: [number, number, boolean][] = [];
      for (let s = 0; s < SAMPLES; s++) {
        const [d, r, u] = project(pts[s * 3], pts[s * 3 + 1], pts[s * 3 + 2]);
        P.push([cx + r * R, cy - u * R, vis(d)]);
      }
      const line = (from: number, to: number) => {
        ctx.beginPath();
        let pen = false;
        for (let s = Math.max(0, Math.floor(from)); s <= Math.min(SAMPLES - 1, Math.ceil(to)); s++) {
          if (!P[s][2]) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(P[s][0], P[s][1]);
          else ctx.moveTo(P[s][0], P[s][1]);
          pen = true;
        }
        ctx.stroke();
      };
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.16 * show;
      line(0, SAMPLES - 1);

      const colour = acc[i % 3];
      const u = reduce ? 0.62 : (((t + i * 0.9) % PERIOD) + PERIOD) % PERIOD / PERIOD;
      const head = ease(Math.min(1, u / 0.5)) * (SAMPLES - 1);
      const tail = Math.max(0, head - SAMPLES * 0.35);
      const fade = u < 0.5 ? 1 : Math.max(0, 1 - (u - 0.5) / 0.4);
      ctx.strokeStyle = colour;
      ctx.lineWidth = Math.max(1.4, R * 0.0045);
      ctx.lineCap = "round";
      ctx.globalAlpha = 0.95 * show * fade;
      line(tail, head);

      const end = P[SAMPLES - 1];
      if (end[2]) {
        // arrival: a ring that opens and fades
        if (u >= 0.5 && u < 0.9) {
          const q = (u - 0.5) / 0.4;
          ctx.beginPath();
          ctx.arc(end[0], end[1], 3 + q * R * 0.06, 0, Math.PI * 2);
          ctx.strokeStyle = colour;
          ctx.lineWidth = 1.2;
          ctx.globalAlpha = (1 - q) * 0.9 * show;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(end[0], end[1], Math.max(1.6, R * 0.006), 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.globalAlpha = 0.8 * show;
        ctx.fill();
      }
    });

    // the head office, with a slow pulse
    const [hd, hr, hu] = project(...(vec(...HQ) as [number, number, number]));
    const hx = cx + hr * R;
    const hy = cy - hu * R;
    const pulse = reduce ? 0 : (t % 2.4) / 2.4;
    ctx.beginPath();
    ctx.arc(hx, hy, 4 + pulse * R * 0.08, 0, Math.PI * 2);
    ctx.strokeStyle = acc[0];
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = (1 - pulse) * show;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(hx, hy, Math.max(3, R * 0.011), 0, Math.PI * 2);
    ctx.fillStyle = acc[0];
    ctx.globalAlpha = show;
    ctx.fill();
    ctx.globalAlpha = 1;

    if (label.current) {
      label.current.style.transform = `translate(${hx + 12}px, ${hy - 26}px)`;
      label.current.style.opacity = String(hd > 0.1 ? show : 0);
    }
  });

  return (
    <div ref={wrap} className="relative aspect-square w-full">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 block h-full w-full" />
      <svg viewBox={`0 0 ${BOX} ${BOX}`} className="absolute inset-0 h-full w-full" aria-hidden>
        <g fill="var(--color-paper)">
          <g transform={MARK_TRANSFORM}>
            <path d={MARK.arcTop} />
            <path d={MARK.arcBottom} />
          </g>
        </g>
        <motion.g
          fill="var(--color-paper)"
          style={reduce ? { opacity: 0 } : { opacity: steps, scale: stepsScale, transformBox: "view-box", originX: `${C0}px`, originY: `${C0}px` }}
        >
          <g transform={MARK_TRANSFORM}>
            <path d={MARK.steps} />
          </g>
        </motion.g>
      </svg>
      <div
        ref={label}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-md border border-paper/15 bg-ink/85 px-2 py-1 font-mono text-[11px] text-paper/90 backdrop-blur-sm"
        style={{ opacity: 0 }}
      >
        Victoria Island · HQ
      </div>
    </div>
  );
}
