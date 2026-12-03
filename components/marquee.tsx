/** Scrolling strip of party words. Decorative, so screen readers skip it. */
export function Marquee({ words }: { words: string[] }) {
  // Two identical halves: when the first has scrolled away, the loop restarts unseen.
  // Each half repeats the words until it is wider than a large desktop screen.
  const half = `${words.join(" ★ ")} ★ `.repeat(Math.ceil(32 / words.length));

  return (
    <div aria-hidden="true" className="overflow-hidden bg-ink py-2 text-yellow">
      <div className="flex w-max font-display tracking-[0.16em] whitespace-pre uppercase motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused]">
        <span>{half}</span>
        <span>{half}</span>
      </div>
    </div>
  );
}
