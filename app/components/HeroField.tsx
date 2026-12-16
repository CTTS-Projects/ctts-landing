"use client";

import { useEffect, useRef } from "react";
import { readToken, useCanvasLoop } from "./ui";

// A field of dots in perspective that swells like slow water. Drawn in the
// band's type colour, with the highest crests catching the AI accent.

const COLS = 96;
const ROWS = 34;
const Z_NEAR = 1.4;
const Z_FAR = 10;

export default function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, target: 0 });
  const colours = useRef({ ink: "#f2f6fb", accent: "#38b8ff", stamp: "" });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.target = (e.clientX / window.innerWidth - 0.5) * 0.9;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useCanvasLoop(ref, (ctx, w, h, t) => {
    const el = ref.current;
    if (!el) return;
    const theme = document.documentElement.dataset.theme ?? "dark";
    if (colours.current.stamp !== theme) {
      colours.current = { ink: readToken(el, "--color-paper"), accent: readToken(el, "--color-ai"), stamp: theme };
    }
    const { ink, accent } = colours.current;
    const p = pointer.current;
    p.x += (p.target - p.x) * 0.04;

    // Each row spans the screen at its depth, so the field stays even edge to edge;
    // rows bunch towards the horizon and the swell is computed in world space.
    const cols = w < 700 ? 46 : COLS;
    const f = h * 1.05;
    const horizon = h * 0.08;
    const cx = w / 2;
    for (let r = 0; r < ROWS; r++) {
      const z = Z_FAR - (r / (ROWS - 1)) * (Z_FAR - Z_NEAR);
      const depth = 1 - (z - Z_NEAR) / (Z_FAR - Z_NEAR); // 0 far, 1 near
      const half = ((w / 2) * z) / f + 0.4;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const x = -half + u * half * 2 + p.x;
        const y =
          0.16 * Math.sin(x * 0.9 + t * 0.5) +
          0.12 * Math.sin(z * 1.15 - t * 0.65) +
          0.07 * Math.sin((x - z) * 1.7 + t * 0.85);
        const sx = cx + ((x - p.x * 1.6) / z) * f;
        const sy = horizon + ((1 - y) / z) * f;
        if (sx < -4 || sx > w + 4 || sy > h + 4) continue;
        const edge = Math.min(1, Math.min(u, 1 - u) * 6);
        const crest = y > 0.2;
        const alpha = (0.1 + 0.55 * depth ** 1.3) * edge * (crest ? 1.25 : 1);
        const s = Math.max(0.9, 3 / z);
        ctx.globalAlpha = Math.min(0.85, alpha);
        ctx.fillStyle = crest ? accent : ink;
        ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
      }
    }
    ctx.globalAlpha = 1;
  });

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block ${className}`} />;
}
