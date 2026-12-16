import { BrainCircuit, ChartCandlestick, ShieldCheck, type LucideIcon } from "lucide-react";
import type { PillarKey } from "../content";

/** One line icon per discipline, used wherever a discipline is named. */
export const PILLAR_ICON: Record<PillarKey, LucideIcon> = { ai: BrainCircuit, sec: ShieldCheck, trade: ChartCandlestick };
