import { BrainCircuit, Building2, ChartCandlestick, CodeXml, Rocket, Wallet, type LucideIcon } from "lucide-react";
import type { AreaKey, Tone } from "../content";

/** One line icon per area of expertise, used wherever an area is named. */
export const AREA_ICON: Record<AreaKey, LucideIcon> = {
  ai: BrainCircuit,
  software: CodeXml,
  fintech: Wallet,
  markets: ChartCandlestick,
  enterprise: Building2,
  startups: Rocket,
};

/** Tailwind classes for each accent, spelled out so the compiler keeps them. */
export const TONE_TEXT: Record<Tone, string> = { tech: "text-tech", ai: "text-ai", fin: "text-fin" };
export const TONE_BG: Record<Tone, string> = { tech: "bg-tech", ai: "bg-ai", fin: "bg-fin" };
