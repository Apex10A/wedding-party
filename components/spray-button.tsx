"use client";

import { useState, type CSSProperties } from "react";

const NOTES_PER_SPRAY = 24;
// Older notes are dropped, so endless tapping can't slow down a cheap phone.
const MAX_NOTES = 96;

type Note = { id: number; style: CSSProperties };

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makeNote(id: number): Note {
  const style: Record<string, string> = {
    left: `${between(-5, 90)}%`,
    "--drift": `${between(-25, 25)}vw`,
    "--spin": `${between(400, 1100)}deg`,
    animationDelay: `${between(0, 900)}ms`,
    animationDuration: `${between(1800, 3200)}ms`,
  };
  return { id, style };
}

/**
 * Purely decorative: no money moves. The notes are invented, not copies of naira,
 * because spraying or imitating real notes is an offence in Nigeria.
 */
export function SprayButton({ coupleNames }: { coupleNames: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [total, setTotal] = useState(0);

  function spray() {
    const fresh = Array.from({ length: NOTES_PER_SPRAY }, (_, i) => makeNote(total + i));
    setNotes((current) => [...current, ...fresh].slice(-MAX_NOTES));
    setTotal(total + NOTES_PER_SPRAY);
  }

  const initials = coupleNames
    .split(" & ")
    .map((name) => name[0])
    .join("&");

  return (
    <>
      <button
        type="button"
        onClick={spray}
        className="min-h-13 cursor-pointer touch-manipulation bg-yellow px-7 font-display text-xl tracking-wider text-ink uppercase transition-[background-color,scale] hover:bg-cream active:scale-95"
      >
        Tap to spray
      </button>
      <p role="status">
        {total === 0 ? (
          "Watch the notes fly. It’s just for fun and costs nothing."
        ) : (
          <>
            <span lang="yo">Ẹ ṣé!</span> You have sprayed {total} pretend notes.
          </>
        )}
      </p>
      {/* Rains over the whole screen, but behind the music player (z-40). With reduced motion there is only the thank-you above. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden"
      >
        {notes.map((note) => (
          <span
            key={note.id}
            style={note.style}
            onAnimationEnd={() => setNotes((all) => all.filter(({ id }) => id !== note.id))}
            className="absolute top-0 grid h-11 w-22 animate-spray place-items-center border-3 border-yellow bg-green font-display text-cream outline-2 outline-ink"
          >
            <span className="grid size-8 place-items-center rounded-full border-2 border-yellow text-sm">
              {initials}
            </span>
          </span>
        ))}
      </div>
    </>
  );
}
