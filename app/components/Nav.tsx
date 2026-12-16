"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { mailto, nav } from "../content";
import { Mark } from "./Mark";
import { ThemeChooser, ThemeToggle } from "./ThemeSwitch";
import { Button, EASE } from "./ui";

/**
 * Sticky bar. It is authored as a dark band (data-nav="dark"), so the theme's
 * token swap recolours it along with the page.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 24);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const bar = scrolled ? "bg-ink/80 border-paper/10" : "bg-transparent border-transparent";

  return (
    <header data-nav="dark" className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-500 ${bar}`}>
      <div className={`band transition-[height] duration-500 ${scrolled ? "h-16" : "h-20"}`}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3 text-paper" aria-label="CTTS home">
            <Mark className="h-8 w-auto" />
            <span className="font-display text-[19px] font-bold tracking-[-0.02em]">CTTS</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main" onPointerLeave={() => setHover(null)}>
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onPointerEnter={() => setHover(l.href)}
                onFocus={() => setHover(l.href)}
                onBlur={() => setHover(null)}
                className="relative isolate rounded-full px-4 py-2 text-[15px] font-medium text-paper/75 transition-colors duration-300 hover:text-paper"
              >
                {/* one highlight that glides from link to link */}
                {hover === l.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 -z-10 rounded-full bg-paper/[0.09]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle />
            <Button href={mailto("Consultation request")} className="h-10 px-5 text-[14px]">
              Book a consultation
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full text-paper lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <motion.div className="h-px origin-left bg-paper/50" style={{ scaleX: progress }} />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="band fixed inset-x-0 top-0 -z-10 flex h-[100dvh] flex-col justify-center bg-ink text-paper lg:hidden"
          >
            <ul className="space-y-3">
              {nav.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.05 * i }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl font-semibold tracking-[-0.03em]">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12">
              <Button href={mailto("Consultation request")}>Book a consultation</Button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-[14px] text-paper/50">
              Theme
              <ThemeChooser />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
