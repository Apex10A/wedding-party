import type { ReactNode } from "react";

const SHAPES = {
  label: "inline-block -rotate-4 px-3.5 py-1.5 tracking-widest",
  round: "flex size-26 rotate-10 flex-col items-center justify-center rounded-full text-center",
};

type Props = { shape?: keyof typeof SHAPES; colours: string; children: ReactNode };

/** A flat, crooked sticker. */
export function Sticker({ shape = "label", colours, children }: Props) {
  return <span className={`font-display uppercase ${SHAPES[shape]} ${colours}`}>{children}</span>;
}
