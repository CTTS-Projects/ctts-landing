"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useId } from "react";
import { setTheme, useTheme, type ThemePref } from "./theme";
import { EASE } from "./ui";

const at = (e: React.MouseEvent) => ({ x: e.clientX, y: e.clientY });

/** A small round button for the nav: flips between light and dark. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme } = useTheme();
  const toLight = theme === "dark";
  return (
    <button
      type="button"
      onClick={(e) => setTheme(toLight ? "light" : "dark", at(e))}
      aria-label={toLight ? "Switch to light theme" : "Switch to dark theme"}
      title={toLight ? "Light theme" : "Dark theme"}
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full text-paper/70 transition-colors hover:bg-paper/[0.08] hover:text-paper ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={toLight ? "sun" : "moon"}
          initial={{ y: 18, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -18, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid place-items-center"
        >
          {toLight ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

const OPTIONS: { pref: ThemePref; label: string; Icon: LucideIcon }[] = [
  { pref: "system", label: "Match my device", Icon: Monitor },
  { pref: "light", label: "Light", Icon: Sun },
  { pref: "dark", label: "Dark", Icon: Moon },
];

/** Three-way choice for the footer and the phone menu: device, light or dark. */
export function ThemeChooser({ className = "" }: { className?: string }) {
  const { pref } = useTheme();
  const id = useId();
  return (
    <div role="radiogroup" aria-label="Theme" className={`inline-flex items-center gap-0.5 rounded-full border border-paper/10 p-1 ${className}`}>
      {OPTIONS.map(({ pref: p, label, Icon }) => {
        const on = pref === p;
        return (
          <button
            key={p}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={label}
            title={label}
            onClick={(e) => setTheme(p, at(e))}
            className={`relative grid h-8 w-8 place-items-center rounded-full transition-colors ${on ? "text-paper" : "text-paper/45 hover:text-paper/80"}`}
          >
            {on && <motion.span layoutId={`theme-pill-${id}`} className="absolute inset-0 rounded-full bg-paper/[0.1]" transition={{ duration: 0.45, ease: EASE }} />}
            <Icon size={15} strokeWidth={1.8} className="relative" />
          </button>
        );
      })}
    </div>
  );
}
