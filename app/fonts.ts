import { Charm, Vollkorn } from "next/font/google";

/**
 * Both fonts pass the Yoruba/Igbo test string (see /style-guide). Many popular
 * wedding fonts do not: Dancing Script, Playball, Alex Brush and Playfair
 * Display have no "ṣ" or "ṅ". Re-run the test before swapping a font.
 *
 * `subsets` only controls what is PRELOADED. The latin-ext and vietnamese files
 * (which hold ṣ, ṅ, ẹ, ọ and the tone marks) are still declared, and the browser
 * downloads them only on pages that use those letters.
 */
export const scriptFont = Charm({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-charm",
});

// One variable font for headings and body: every weight in a single download.
export const serifFont = Vollkorn({
  subsets: ["latin"],
  variable: "--font-vollkorn",
});
