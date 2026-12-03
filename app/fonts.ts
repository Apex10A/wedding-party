import { Anton, Crimson_Pro, Plus_Jakarta_Sans } from "next/font/google";

/**
 * All three pass the Yoruba/Igbo test string (see /style-guide). The mockup's
 * Instrument Serif and DM Sans do not: they have no "ọ", "ṣ" or "ṅ", so the
 * browser swaps in another font mid-word. Re-run the test before changing a font.
 *
 * `subsets` only controls what is PRELOADED. The latin-ext and vietnamese files
 * (which hold ṣ, ṅ, ẹ, ọ and the tone marks) are still declared, and the browser
 * downloads them only on pages that use those letters.
 */

/** Names, titles and buttons. Anton has one weight, so never add font-bold to it. */
export const displayFont = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

/** Greetings and the big ampersand. Only the italic is loaded. */
export const accentFont = Crimson_Pro({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-crimson",
});

/** Everything else. A variable font: every weight in a single download. */
export const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
