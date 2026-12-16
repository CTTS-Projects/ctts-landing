"use client";

import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { EMAIL, mailto, nav, pillars, socials } from "../content";
import { Mark } from "./Mark";
import Modal from "./Modal";
import { ThemeChooser } from "./ThemeSwitch";

export default function Footer() {
  const [legal, setLegal] = useState<null | "privacy" | "terms">(null);
  const year = new Date().getFullYear();

  return (
    <footer data-nav="dark" className="band relative bg-ink pb-10 text-paper">
      <div className="wrap">
        <div className="grid gap-12 border-t border-paper/10 pt-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="CTTS home">
              <Mark className="h-9 w-auto" />
              <span className="font-display text-[22px] font-bold tracking-[-0.02em]">CTTS</span>
            </a>
            <p className="mt-5 max-w-[24em] text-[15px] text-paper/60">
              AI, cybersecurity and digital-trading insight for businesses and investors worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold text-paper/50">Solutions</h4>
            <ul className="mt-5 space-y-3">
              {pillars.map((p) => (
                <li key={p.key}>
                  <a href="#solutions" className="text-[15px] text-paper/80 transition-colors hover:text-paper">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold text-paper/50">Company</h4>
            <ul className="mt-5 space-y-3">
              {nav.slice(1).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[15px] text-paper/80 transition-colors hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-[15px] text-paper/80 transition-colors hover:text-paper">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold text-paper/50">Contact</h4>
            <ul className="mt-5 space-y-3 text-[15px] text-paper/80">
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-paper">
                  <Mail size={16} className="text-paper/50" />
                  {EMAIL}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={16} className="text-paper/50" />
                Victoria Island
              </li>
            </ul>
            <a
              href={mailto("Subscribe to CTTS insights")}
              className="mt-7 inline-flex h-11 items-center rounded-full border border-paper/20 px-5 text-[14px] font-semibold transition-colors hover:border-paper/50"
            >
              Get our insights by email
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-paper/10 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[14px] font-medium text-paper/60 transition-colors hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-paper/45">
            <span>&copy; {year} CTTS. All rights reserved.</span>
            <button type="button" onClick={() => setLegal("privacy")} className="transition-colors hover:text-paper">
              Privacy policy
            </button>
            <button type="button" onClick={() => setLegal("terms")} className="transition-colors hover:text-paper">
              Terms of service
            </button>
            <ThemeChooser />
          </div>
        </div>
      </div>

      <Modal open={legal === "privacy"} onClose={() => setLegal(null)} title="Privacy policy">
        <p>
          CTTS respects your privacy. We only collect the information you choose to share with us, such as your name and email address when you
          contact us or ask for our insights.
        </p>
        <p>
          We use this information only to respond to your enquiries and to send you relevant insights. We never sell your data to third parties,
          and you can ask us to remove it at any time.
        </p>
        <p>
          For any privacy request, email us at{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline underline-offset-2">
            {EMAIL}
          </a>
          .
        </p>
      </Modal>

      <Modal open={legal === "terms"} onClose={() => setLegal(null)} title="Terms of service">
        <p>
          By using the CTTS website and services, you agree to use them lawfully and in good faith. All content, branding and materials on this site
          are the property of CTTS.
        </p>
        <p>
          Our insights and tools are provided for information and don&apos;t constitute financial advice. You remain responsible for your own trading
          and investment decisions.
        </p>
        <p>
          Questions about these terms? Reach us at{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline underline-offset-2">
            {EMAIL}
          </a>
          .
        </p>
      </Modal>
    </footer>
  );
}
