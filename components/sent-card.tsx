"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const PAPER = ["bg-tomato", "bg-cream", "bg-ink", "bg-green outline-1 outline-yellow"];
const PIECES = 28;

/** Spread evenly over the top half of a circle, at four distances, so it looks scattered. */
function paperStyle(index: number): CSSProperties {
  const angle = Math.PI * (1 + (index + 0.5) / PIECES);
  const distance = 7 + ((index * 5) % 4) * 2.5;
  const style: Record<string, string> = {
    "--x": `${(Math.cos(angle) * distance).toFixed(2)}rem`,
    "--y": `${(Math.sin(angle) * distance).toFixed(2)}rem`,
  };
  return style;
}

/**
 * Replaces a form once it is sent. The card slams down like a stamp, its words follow one
 * by one, and paper flies out if there is something to celebrate.
 */
export function SentCard({ message, celebrate }: { message: string; celebrate: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The card is shorter than the form it replaces, so it may be above the screen.
    ref.current?.scrollIntoView({ block: "center" });
    // Moving focus here makes screen readers read the message.
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className="relative w-full max-w-xl outline-none">
      <p className="-rotate-1 border-2 border-ink bg-green p-6 font-display text-ticket leading-marks wrap-break-word text-cream uppercase shadow-poster motion-safe:animate-slam">
        {message.split(" ").map((word, index) => (
          <span key={index}>
            <span
              className="inline-block max-w-full motion-safe:animate-slam"
              style={{ animationDelay: `${300 + index * 110}ms` }}
            >
              {word}
            </span>{" "}
          </span>
        ))}
      </p>
      {celebrate && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          {Array.from({ length: PIECES }, (_, index) => (
            <span
              key={index}
              style={paperStyle(index)}
              className={`absolute top-1/2 left-1/2 h-4 w-2.5 animate-confetti ${PAPER[index % PAPER.length]}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
