"use client";

import { useState, type CSSProperties } from "react";

const NOTES_PER_SPRAY = 14;
// Older notes are dropped, so endless tapping can't slow down a cheap phone.
const MAX_NOTES = 70;
const NOTE_COLOURS = ["bg-yellow text-ink", "bg-cream text-ink", "bg-ink text-yellow"];

type Note = { id: number; style: CSSProperties };

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makeNote(id: number): Note {
  // Alternate sides, as if guests are spraying from both sides of the couple.
  const fromX = id % 2 === 0 ? between(-15, 5) : between(85, 105);
  const style: Record<string, string> = {
    "--from-x": `${fromX}cqw`,
    "--peak-x": `${between(15, 70)}cqw`,
    "--peak-y": `${between(0, 35)}cqh`,
    // Where the note lands. With reduced motion it simply appears here.
    transform: `translate(${between(0, 82)}cqw, ${between(74, 90)}cqh) rotate(${between(-40, 40)}deg)`,
    animationDelay: `${(id % NOTES_PER_SPRAY) * 70}ms`,
  };
  return { id, style };
}

/**
 * Purely decorative: no money moves. The notes are invented, not copies of naira,
 * because spraying or imitating real notes is an offence in Nigeria.
 */
export function SprayStage({ coupleNames }: { coupleNames: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [total, setTotal] = useState(0);

  function spray() {
    const fresh = Array.from({ length: NOTES_PER_SPRAY }, (_, i) => makeNote(total + i));
    setNotes([...notes, ...fresh].slice(-MAX_NOTES));
    setTotal(total + NOTES_PER_SPRAY);
  }

  const initials = coupleNames
    .split(" & ")
    .map((name) => name[0])
    .join("&");

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="@container-size relative h-80 w-full overflow-hidden border-4 border-yellow bg-ink">
        <p className="absolute inset-x-0 top-[22%] text-center font-display uppercase text-5xl leading-tight text-yellow sm:text-6xl">
          {coupleNames.replace("& ", "&\u00a0")}
        </p>
        <div aria-hidden="true">
          {notes.map((note) => (
            <span
              key={note.id}
              style={note.style}
              className={`absolute top-0 left-0 grid h-8 w-16 place-items-center text-sm font-bold outline-1 -outline-offset-4 outline-current motion-safe:animate-spray ${NOTE_COLOURS[note.id % NOTE_COLOURS.length]}`}
            >
              {initials}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={spray}
        className="cursor-pointer touch-manipulation bg-yellow px-8 py-3.5 text-lg font-bold text-ink transition-transform active:scale-95"
      >
        Spray the couple
      </button>
      <p role="status" className="min-h-12">
        {total === 0 ? (
          "Tap as many times as you like. It’s just for fun and costs nothing."
        ) : (
          <>
            <span lang="yo">Ẹ ṣé!</span> You have sprayed {total} pretend notes.
          </>
        )}
      </p>
    </div>
  );
}
