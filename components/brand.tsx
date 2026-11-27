/**
 * The notvenu mark: a lime slab with "!V" and a hard offset shadow.
 * "!V" is how code writes "not V": not·venu. The V's right arm is steep on purpose, so the pair also reads as an N (not):
 * bang = left stem, V's left arm = diagonal (exactly 60°), steep right arm = right stem.
 * The V's top-left corner joins the "!" bar, so the pair shares one top edge like a ligature.
 *
 * One cut for every size: no fine detail, so it holds from a 16px tab to a poster.
 * The frame (1.5 units, ink) is the shadow's colour, so the lime keeps its edge on any background.
 * Drawn on a 64-unit grid as plain rects and polygons, so it renders identically everywhere, Satori (next/og) included.
 * The viewBox is cropped to the visible footprint (4,6 → 56,54), so `size` is the mark's real width.
 * Keep app/icon.svg and the files in brand/ in sync with these shapes.
 */
export const INK = "#0d0d0d";
export const PAPER = "#fafaf7";
export const LIME = "#d4ff3f";

type Box = { x: number; y: number; w: number; h: number };

export const SHAPES = {
  shadow: { x: 10, y: 12, w: 46, h: 42 },
  frame: { x: 4, y: 6, w: 46, h: 42 },
  window: { x: 5.5, y: 7.5, w: 43, h: 39 },
  radius: 3,
  windowRadius: 1.6,
  // The bang tapers 3.5° a side (an "!" and not an "I") and sits 3.45 units above its dot, the smallest gap that survives 16px.
  bang: "9.06,12.71 16.19,12.71 15.04,31.69 10.21,31.69",
  bangDot: { x: 9.75, y: 35.14, w: 5.75, h: 5.75 },
  v: "16.19,12.71 23.32,12.71 34.08,31.35 37.81,12.71 44.94,12.71 39.3,40.89 32.46,40.89",
};

/** light: on paper/white (default) · dark: on ink/black · lime: on lime or other brand colours. */
export const SCHEMES = {
  light: { win: LIME, type: INK, shadow: INK },
  dark: { win: LIME, type: INK, shadow: PAPER },
  lime: { win: INK, type: LIME, shadow: LIME },
} as const;

/** `size` is the width in px; the height follows the footprint (52 × 48). */
export function LogoMark({ size = 32, scheme = "light", title }: { size?: number; scheme?: keyof typeof SCHEMES; title?: string }) {
  const c = SCHEMES[scheme];
  const S = SHAPES;
  const r = (b: Box, fill: string, rx = 0) => <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={rx} fill={fill} />;
  return (
    <svg width={size} height={(size * 48) / 52} viewBox="4 6 52 48" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {r(S.shadow, c.shadow, S.radius)}
      {r(S.frame, c.shadow, S.radius)}
      {r(S.window, c.win, S.windowRadius)}
      <polygon points={S.bang} fill={c.type} />
      {r(S.bangDot, c.type)}
      <polygon points={S.v} fill={c.type} />
    </svg>
  );
}
