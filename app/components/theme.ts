"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY as KEY } from "./themeScript";

/** What the visitor picked. "system" follows their device setting. */
export type ThemePref = "dark" | "light" | "system";

const EVENT = "ctts-theme";
const THEME_COLOR = { dark: "#0c1b33", light: "#f2f6fb" } as const;

const resolve = (pref: ThemePref) =>
  pref === "system" ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : pref;

/** Applies a theme. Given the point that was clicked, the new theme wipes in from there. */
export function setTheme(pref: ThemePref, from?: { x: number; y: number }) {
  const root = document.documentElement;
  const next = resolve(pref);
  try {
    localStorage.setItem(KEY, pref);
  } catch {
    // private mode: the choice lasts for this visit only
  }
  const commit = () => {
    root.dataset.theme = next;
    root.dataset.themePref = pref;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    window.dispatchEvent(new Event(EVENT));
  };

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (root.dataset.theme === next || reduce || !document.startViewTransition) {
    commit();
    return;
  }
  const t = document.startViewTransition(commit);
  const x = from?.x ?? innerWidth / 2;
  const y = from?.y ?? 0;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  t.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {});
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  const mq = matchMedia("(prefers-color-scheme: light)");
  const onDevice = () => {
    if (document.documentElement.dataset.themePref === "system") setTheme("system");
  };
  mq.addEventListener("change", onDevice);
  return () => {
    window.removeEventListener(EVENT, cb);
    mq.removeEventListener("change", onDevice);
  };
}

const read = () => (document.documentElement.dataset.themePref as ThemePref | undefined) ?? "dark";
const readTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** The visitor's pick and the theme actually showing. */
export function useTheme() {
  const pref = useSyncExternalStore(subscribe, read, () => "dark" as ThemePref);
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as const);
  return { pref, theme };
}
