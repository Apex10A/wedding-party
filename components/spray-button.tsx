"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

const NOTES_PER_TAP = 24;
// While a finger moves up the wad, one note leaves it every this many pixels.
const FLICK_STEP = 22;
// Older notes are dropped, so endless spraying can't slow down a cheap phone.
const MAX_NOTES = 96;

type Note = { id: number; className: string; style: CSSProperties };
type Point = { x: number; y: number; time: number };

const between = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A note that falls from above the screen, for the button. */
function fallingNote(id: number): Note {
  const style: Record<string, string> = {
    left: `${between(-5, 90)}%`,
    "--drift": `${between(-25, 25)}vw`,
    "--spin": `${between(400, 1100)}deg`,
    animationDelay: `${between(0, 900)}ms`,
    animationDuration: `${between(1800, 3200)}ms`,
  };
  return { id, className: "top-0 animate-spray", style };
}

/** A note that leaves the finger, flies as high as the flick was fast, then falls. */
function flickedNote(id: number, from: Point, to: Point): Note {
  const speed = (from.y - to.y) / Math.max(to.time - from.time, 1); // px per ms
  const sideways = (to.x - from.x) * 4 + between(-70, 70);
  const style: Record<string, string> = {
    left: `${to.x - 44}px`,
    top: `${to.y - 22}px`,
    "--peak-x": `${sideways * 0.6}px`,
    "--peak-y": `${-clamp(speed * 260, 140, 520) * between(0.8, 1.2)}px`,
    "--drift": `${sideways * 1.5}px`,
    "--spin": `${between(400, 1000)}deg`,
    animationDuration: `${between(1500, 2300)}ms`,
  };
  return { id, className: "animate-flick", style };
}

/** Invented banknote with the couple's initials. Never a copy of real naira. */
const NOTE_LOOK =
  "absolute grid h-11 w-22 place-items-center border-3 border-yellow bg-green font-display text-cream outline-2 outline-ink";

function NoteFace({ initials }: { initials: string }) {
  return (
    <span className="grid size-8 place-items-center rounded-full border-2 border-yellow text-sm">
      {initials}
    </span>
  );
}

/**
 * Spray by flicking notes off a wad, or with the button for anyone who can't swipe.
 * Purely decorative: no money moves. The notes are invented because spraying or
 * imitating real notes is an offence in Nigeria.
 */
export function SprayButton({ coupleNames }: { coupleNames: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [total, setTotal] = useState(0);
  const nextId = useRef(0);
  // Where the last note left the finger. Null while nobody is touching the wad.
  const lastPoint = useRef<Point | null>(null);

  const initials = coupleNames
    .split(" & ")
    .map((name) => name[0])
    .join("&");

  function add(count: number, makeNote: (id: number) => Note) {
    const fresh = Array.from({ length: count }, () => makeNote(nextId.current++));
    setNotes((current) => [...current, ...fresh].slice(-MAX_NOTES));
    setTotal((current) => current + count);
  }

  const pointOf = (event: PointerEvent): Point => ({
    x: event.clientX,
    y: event.clientY,
    time: event.timeStamp,
  });

  function startFlick(event: PointerEvent<HTMLDivElement>) {
    // Keep receiving moves after the finger has left the wad.
    event.currentTarget.setPointerCapture(event.pointerId);
    lastPoint.current = pointOf(event);
  }

  function moveFlick(event: PointerEvent<HTMLDivElement>) {
    const from = lastPoint.current;
    if (!from) return;
    const to = pointOf(event);
    const climbed = from.y - to.y;
    if (climbed < 0) lastPoint.current = to; // Moving back down, ready for the next flick.
    if (climbed < FLICK_STEP) return;

    lastPoint.current = to;
    // Phones report a fast flick as a few long jumps, so one move can release several.
    add(clamp(Math.floor(climbed / FLICK_STEP), 1, 5), (id) => flickedNote(id, from, to));
    navigator.vibrate?.(8); // A tiny buzz on Android. iPhones don't support it.
  }

  function endFlick() {
    lastPoint.current = null;
  }

  return (
    <>
      <div
        aria-hidden="true"
        onPointerDown={startFlick}
        onPointerMove={moveFlick}
        onPointerUp={endFlick}
        onPointerCancel={endFlick}
        // touch-none: an upward swipe here sprays instead of scrolling the page.
        className="relative mt-6 h-32 w-48 cursor-grab touch-none self-center select-none active:cursor-grabbing motion-reduce:hidden"
      >
        {["-rotate-6", "rotate-5", "-rotate-3", "rotate-2"].map((tilt) => (
          <span key={tilt} className={`${NOTE_LOOK} top-4 left-2 h-22 w-44 ${tilt}`} />
        ))}
        <span className={`${NOTE_LOOK} wad-peek top-4 left-2 h-22 w-44 text-center`}>
          <span className="text-xl leading-tight tracking-wider text-yellow uppercase">
            ↑ Flick up
            <br />
            to spray
          </span>
        </span>
      </div>
      <button
        type="button"
        onClick={() => add(NOTES_PER_TAP, fallingNote)}
        className="min-h-13 cursor-pointer touch-manipulation self-center bg-yellow px-7 font-display text-xl tracking-wider text-ink uppercase transition-[background-color,scale] hover:bg-cream active:scale-95"
      >
        Or tap to spray
      </button>
      <p role="status" className="w-full text-center">
        {total === 0 ? (
          "It’s just for fun and costs nothing."
        ) : (
          <>
            <span lang="yo">Ẹ ṣé!</span> You have sprayed {total} pretend notes.
          </>
        )}
      </p>
      {/* Covers the whole screen, but stays behind the music player (z-40). With reduced
          motion there is only the thank-you above. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden"
      >
        {notes.map((note) => (
          <span
            key={note.id}
            style={note.style}
            onAnimationEnd={() => setNotes((all) => all.filter(({ id }) => id !== note.id))}
            className={`${NOTE_LOOK} ${note.className}`}
          >
            <NoteFace initials={initials} />
          </span>
        ))}
      </div>
    </>
  );
}
