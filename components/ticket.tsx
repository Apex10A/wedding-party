import { formatDay, formatTime } from "@/lib/dates";
import type { WeddingEvent } from "@/lib/site-schema";

const DAY_NAMES = ["one", "two", "three", "four", "five"];

/** Used in order. Yellow on tomato is too weak for a small label, so that one is cream. */
const COLOURS = [
  { body: "bg-cream text-ink", label: "text-tomato" },
  { body: "bg-green text-cream", label: "text-yellow" },
  { body: "bg-tomato text-cream", label: "text-cream" },
];

/** Half circle "punched" out of the edge: it is filled with the page colour behind the ticket. */
function Notch({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute -top-3.5 h-6.5 w-3.5 border-2 border-ink bg-yellow ${className}`}
    />
  );
}

type Props = { event: WeddingEvent; index: number; showDressCode: boolean };

export function Ticket({ event, index, showDressCode }: Props) {
  const colours = COLOURS[index % COLOURS.length];

  return (
    <article className={`flex h-full flex-col border-2 border-ink ${colours.body}`}>
      <div className="grow p-5">
        <p className={`font-display tracking-[0.14em] uppercase ${colours.label}`}>
          Day {DAY_NAMES[index] ?? index + 1}
        </p>
        <h3 className="font-display text-ticket uppercase">{event.title}</h3>
        {event.localTitle && (
          <p lang={event.localTitle.lang} className="mt-1 font-accent text-2xl italic">
            {event.localTitle.text}
          </p>
        )}
        <p className="mt-3 font-bold">
          {event.venue}, {event.city}
        </p>
        {event.note && <p className="mt-1">{event.note}</p>}
        {showDressCode && (
          <p className="mt-3">
            <b>Wear:</b> {event.dressCode}
          </p>
        )}
      </div>
      <div className="relative border-t-2 border-dashed border-current">
        <Notch className="-left-0.5 rounded-r-full border-l-0" />
        <Notch className="-right-0.5 rounded-l-full border-r-0" />
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-3 font-bold">
        <time dateTime={event.startsAt}>
          {formatDay(event.startsAt)} · <span className="uppercase">{formatTime(event.startsAt)}</span>
        </time>
        <a
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open map for the ${event.title.toLowerCase()}`}
          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-4"
        >
          Open map
        </a>
      </div>
    </article>
  );
}
