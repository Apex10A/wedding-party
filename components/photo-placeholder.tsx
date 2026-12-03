const RAYS = {
  tomato: "[--ray:var(--theme-tomato)]",
  green: "[--ray:var(--theme-green)]",
  ink: "[--ray:var(--theme-ink)]",
};

type Props = {
  rays?: keyof typeof RAYS;
  /** Shape of the photo it stands in for, and the size of its text. */
  className: string;
};

/** Demo only: marks where a client's photo goes, over the rays of an old party flyer. */
export function PhotoPlaceholder({ rays = "tomato", className }: Props) {
  return (
    <div className={`sunburst grid place-items-center border-2 border-ink ${RAYS[rays]} ${className}`}>
      <p className="-rotate-4 bg-ink px-[0.45em] py-[0.25em] text-center font-display leading-tight text-yellow uppercase">
        Your photo
        <br />
        here
      </p>
    </div>
  );
}
