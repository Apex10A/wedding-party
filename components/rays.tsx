import type { ReactNode } from "react";

const COLOURS = {
  tomato: "[--ray:var(--theme-tomato)]",
  green: "[--ray:var(--theme-green)]",
  ink: "[--ray:var(--theme-ink)]",
};

type Props = {
  colour?: keyof typeof COLOURS;
  /** Shape of the photo it stands in for, and the size of its text. */
  className: string;
  children: ReactNode;
};

/** Stands in for a missing photo: party-flyer rays with a crooked label on top. */
export function Rays({ colour = "tomato", className, children }: Props) {
  return (
    <div className={`sunburst grid place-items-center border-2 border-ink ${COLOURS[colour]} ${className}`}>
      <p className="-rotate-4 bg-ink px-[0.45em] py-[0.25em] text-center font-display leading-tight text-yellow uppercase">
        {children}
      </p>
    </div>
  );
}

/** Demo only: marks where a client's photo goes. */
export function PhotoPlaceholder(props: Omit<Props, "children">) {
  return (
    <Rays {...props}>
      Your photo
      <br />
      here
    </Rays>
  );
}
