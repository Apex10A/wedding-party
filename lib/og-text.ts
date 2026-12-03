/**
 * Capitals with a tone mark that have no single Unicode character. The share image's
 * font has a ready-made glyph for each, from U+E000 on, in this order. See
 * scripts/build-og-font.py for why.
 */
const CLUSTERS = [..."ẸỌỊỤM"].flatMap((base) => [`${base}̀`, `${base}́`]);

/** Uppercases text for the share image and swaps in the ready-made letters. */
export function ogText(text: string): string {
  // NFC puts marks in a standard order, however the name was typed.
  // M with an acute has its own character (Ḿ), so NFC has already dealt with it.
  return CLUSTERS.reduce(
    (result, cluster, index) =>
      result.replaceAll(cluster, String.fromCodePoint(0xe000 + index)),
    text.toUpperCase().normalize("NFC"),
  );
}
