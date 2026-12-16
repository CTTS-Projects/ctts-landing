/** The band's type colour at a given strength, for SVG strokes and fills that follow the theme. */
export const fg = (alpha: number) => `color-mix(in srgb, var(--color-paper) ${Math.round(alpha * 100)}%, transparent)`;
