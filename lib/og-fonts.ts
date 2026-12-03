import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * The image generator cannot use next/font (it has no browser and reads only ttf, otf
 * or woff), so these two are files. They hold every Yoruba, Igbo and Hausa letter.
 */
const load = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function ogFonts() {
  const [anton, crimson] = await Promise.all([
    load("Anton-Regular.ttf"),
    load("CrimsonPro-Italic.ttf"),
  ]);
  return [
    { name: "Anton", data: anton, weight: 400 as const, style: "normal" as const },
    { name: "Crimson Pro", data: crimson, weight: 400 as const, style: "italic" as const },
  ];
}
