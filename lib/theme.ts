import type { CSSProperties } from "react";
import type { Theme } from "./site-schema.ts";

/** Turns a site's theme into the CSS variables that globals.css maps to Tailwind. */
export function themeToCssVars(theme: Theme): CSSProperties {
  return Object.fromEntries(
    Object.entries(theme).map(([name, value]) => [`--theme-${name}`, value]),
  );
}
