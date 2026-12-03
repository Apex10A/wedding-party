/**
 * Aso oke drawn as SVG patterns. The real cloth is woven in narrow strips sewn
 * side by side, so the drawing is too: each strip is one repeating tile, 56px wide.
 * Colours come from the theme, and it costs under 2 KB instead of a photo.
 */
const STRIP = 56;
const TILE_HEIGHT = 112;

/** Slim lozenge, like an inlaid motif between the stripes. */
function Lozenge({ y, className }: { y: number; className: string }) {
  return <path className={className} d={`M28 ${y}l8 18-8 18-8-18z`} />;
}

/** Pairs of small holes, the openwork that marks out "onijawu" aso oke. */
function Eyelets({ rows, className }: { rows: number[]; className: string }) {
  return rows.flatMap((y) =>
    [23, 33].map((x) => (
      <ellipse key={`${x}-${y}`} className={className} cx={x} cy={y} rx="2" ry="3.5" />
    )),
  );
}

function Stripe({ x, width, className }: { x: number; width: number; className: string }) {
  return <rect x={x} width={width} height={TILE_HEIGHT} className={className} />;
}

const VARIANTS = ["gold", "emerald", "ivory"] as const;
export type ClothVariant = (typeof VARIANTS)[number];

const tile = { width: STRIP, height: TILE_HEIGHT, patternUnits: "userSpaceOnUse" } as const;

/** Pattern definitions. Render once per page, before any cloth. */
export function AsoOkeDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <pattern id="weft" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" className="fill-ink/25" />
        </pattern>

        <pattern id="cloth-gold" {...tile}>
          <Stripe x={0} width={STRIP} className="fill-gold" />
          {[2, 6, 10, 44, 48, 52].map((x) => (
            <Stripe key={x} x={x} width={2} className="fill-primary" />
          ))}
          <Eyelets rows={[7, 21, 35, 49, 63, 77, 91, 105]} className="fill-primary" />
        </pattern>

        <pattern id="cloth-emerald" {...tile}>
          <Stripe x={0} width={STRIP} className="fill-accent" />
          {[4, 8, 12, 42, 46, 50].map((x) => (
            <Stripe key={x} x={x} width={2} className="fill-gold" />
          ))}
          <Lozenge y={10} className="fill-paper" />
          <Eyelets rows={[60, 74, 88, 102]} className="fill-ink" />
        </pattern>

        <pattern id="cloth-ivory" {...tile}>
          <Stripe x={0} width={STRIP} className="fill-primary" />
          <Stripe x={4} width={6} className="fill-paper" />
          <Stripe x={14} width={2} className="fill-gold" />
          <Stripe x={20} width={16} className="fill-gold" />
          <Stripe x={26} width={4} className="fill-primary" />
          <Stripe x={40} width={2} className="fill-gold" />
          <Stripe x={46} width={6} className="fill-paper" />
        </pattern>

        {VARIANTS.map((variant) => (
          <pattern
            key={variant}
            id={`cloth-${variant}-across`}
            href={`#cloth-${variant}`}
            patternTransform="rotate(90)"
          />
        ))}

        <pattern id="fringe" width="4" height="24" patternUnits="userSpaceOnUse">
          <rect width="2" height="24" className="fill-gold" />
        </pattern>
      </defs>
    </svg>
  );
}

function Cloth({ fill, className }: { fill: string; className: string }) {
  return (
    <svg aria-hidden="true" width="100%" className={`block ${className}`}>
      <rect width="100%" height="100%" fill={`url(#${fill})`} />
      <rect width="100%" height="100%" fill="url(#weft)" />
    </svg>
  );
}

// Enough strips for half of a 2000px-wide screen; narrower panels crop the rest.
const PANEL_STRIPS = 18;

/**
 * One half of the hero curtain. "Opening" squeezes the panel towards its outer edge,
 * so the stripes bunch up like gathered fabric. Scaling is cheap even on old phones.
 */
export function AsoOkeCurtain({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-y-0 flex w-1/2 overflow-hidden transition-transform duration-[2200ms] ease-in-out will-change-transform group-has-checked/stage:scale-x-[0.13] motion-reduce:transition-none ${
        isLeft ? "left-0 origin-left flex-row-reverse" : "right-0 origin-right"
      }`}
    >
      {Array.from({ length: PANEL_STRIPS }, (_, i) => (
        <div key={i} className="w-14 shrink-0">
          <Cloth fill={`cloth-${VARIANTS[i % VARIANTS.length]}`} className="h-full" />
        </div>
      ))}
      <div className="curtain-folds absolute inset-0" />
    </div>
  );
}

/** Fringed strip across the top of the stage. */
export function AsoOkePelmet() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 drop-shadow-lg">
      <AsoOkeBand variant="ivory" />
      <svg width="100%" height="24" className="block bg-primary">
        <rect width="100%" height="100%" fill="url(#fringe)" />
      </svg>
    </div>
  );
}

/** One strip laid sideways, used as a divider between chapters. */
export function AsoOkeBand({ variant }: { variant: ClothVariant }) {
  return <Cloth fill={`cloth-${variant}-across`} className="h-14" />;
}
