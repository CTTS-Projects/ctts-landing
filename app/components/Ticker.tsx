import { capabilities } from "../content";
import { PILLAR_ICON } from "./pillarIcons";

/** A slow ticker of what we build. Pauses under the pointer; still for reduced motion. */
export default function Ticker() {
  const row = (copy: number) =>
    capabilities.map((c) => {
      const Icon = PILLAR_ICON[c.pillar];
      return (
        <li key={`${copy}-${c.label}`} className="flex flex-none items-center gap-3 pr-12" aria-hidden={copy > 0 || undefined}>
          <Icon size={18} strokeWidth={1.6} className="text-paper/45" />
          <span className="font-display text-[clamp(1.05rem,1.6vw,1.35rem)] font-semibold tracking-[-0.02em] text-paper/85">{c.label}</span>
        </li>
      );
    });
  return (
    <div data-nav="dark" className="ticker-wrap relative overflow-hidden border-y border-paper/10 bg-ink py-6 text-paper">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="ticker flex w-max" aria-label="What we build">
          {row(0)}
          {row(1)}
        </ul>
      </div>
    </div>
  );
}
