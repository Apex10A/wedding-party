import { useId, type ReactNode } from "react";
import type { AsoEbiGroup } from "@/lib/site-schema";

/**
 * One repeating 48px tile per fabric, drawn in light and dark over the group's
 * colour, so any colour a couple picks gets a believable swatch without a photo.
 */
const TILES: Record<AsoEbiGroup["fabric"], ReactNode> = {
  // Corded flowers on a net ground
  lace: (
    <g className="fill-paper/80">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cx="24" cy="15" rx="4" ry="7" transform={`rotate(${angle} 24 24)`} />
      ))}
      {[0, 12, 36, 48].flatMap((x) =>
        [0, 48].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />),
      )}
      {[12, 24, 36].flatMap((y) =>
        [0, 48].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />),
      )}
    </g>
  ),
  // Warp stripes with openwork holes
  "aso-oke": (
    <>
      <path className="fill-gold" d="M3 0h3v48H3zM9 0h2v48H9zM37 0h2v48h-2zM42 0h3v48h-3z" />
      <path className="fill-ink/40" d="M0 0h1v48H0zM47 0h1v48h-1z" />
      {[6, 18, 30, 42].map((y) => (
        <g key={y} className="fill-ink/70">
          <ellipse cx="20" cy={y} rx="2" ry="3.5" />
          <ellipse cx="28" cy={y} rx="2" ry="3.5" />
        </g>
      ))}
    </>
  ),
  // Bold wax-print discs
  ankara: (
    <>
      <circle cx="24" cy="24" r="21" className="fill-primary" />
      <circle cx="24" cy="24" r="16" className="fill-paper" />
      <circle cx="24" cy="24" r="12" className="fill-accent" />
      <circle cx="24" cy="24" r="5" className="fill-gold" />
      {[0, 48].flatMap((x) =>
        [0, 48].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" className="fill-ink" />),
      )}
    </>
  ),
  // Hand-painted squares: rings, dots, combed lines and leaves
  adire: (
    <g className="fill-none stroke-paper/75" strokeWidth="1.5">
      <path d="M0 0h48M0 24h48M0 0v48M24 0v48" />
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M28 4v16M32 4v16M36 4v16M40 4v16M44 4v16" />
      <path d="M4 36q8-11 16 0q-8 11-16 0M4 36h16" />
      <path strokeLinecap="round" strokeWidth="3" d="M30 30h0M36 30h0M42 30h0M30 36h0M36 36h0M42 36h0M30 42h0M36 42h0M42 42h0" />
    </g>
  ),
};

export function FabricSwatch({ group }: { group: AsoEbiGroup }) {
  const id = useId();
  return (
    <svg
      role="img"
      aria-label={`${group.colourName} ${group.fabric.replace("-", " ")} swatch`}
      className="pinked-edge w-28 shrink-0 self-stretch sm:w-48"
    >
      <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
        <rect width="48" height="48" fill={group.colourHex} />
        {TILES[group.fabric]}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
