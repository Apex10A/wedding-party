import { formatDate, formatTime } from "@/lib/dates";
import type { WeddingEvent } from "@/lib/site-schema";
import { AsoOkeBand } from "./aso-oke";

/** Each ceremony has its own colour and cloth, so guests can tell them apart. */
const CHAPTERS = {
  introduction: { yoruba: "Mọ̀ mí, n mọ̀ ọ́", colours: "bg-yellow text-ink", band: "emerald" },
  traditional: { yoruba: "Ìdána", colours: "bg-green text-cream", band: "gold" },
  white: { yoruba: "Ìgbéyàwó", colours: "bg-cream text-ink", band: "ivory" },
} as const;

type Props = { event: WeddingEvent; showDressCode: boolean; isDemo: boolean };

export function EventChapter({ event, showDressCode, isDemo }: Props) {
  const chapter = CHAPTERS[event.kind];

  return (
    <article className={chapter.colours}>
      <AsoOkeBand variant={chapter.band} />
      <div className="mx-auto max-w-2xl px-gutter py-section">
        <h3 className="text-4xl leading-tight font-display uppercase text-balance sm:text-5xl">
          {event.title}
        </h3>
        <p lang="yo" className="mt-1 text-2xl italic">
          {chapter.yoruba}
        </p>
        {event.note && <p className="mt-5 text-lg text-pretty">{event.note}</p>}

        <dl className="mt-8 space-y-5 text-lg [&_dd]:text-xl [&_dd]:font-bold [&_dd]:text-pretty">
          <div>
            <dt>When</dt>
            <dd>
              <time dateTime={event.startsAt}>
                {formatDate(event.startsAt)}, {formatTime(event.startsAt)}
              </time>
            </dd>
          </div>
          <div>
            <dt>Where</dt>
            <dd>{event.venue}</dd>
          </div>
          {showDressCode && (
            <div>
              <dt>What to wear</dt>
              <dd>{event.dressCode}</dd>
            </div>
          )}
        </dl>

        <a
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open map for the ${event.title.toLowerCase()}`}
          className="mt-8 inline-block border-2 border-current px-6 py-3 text-lg font-bold underline-offset-4 hover:underline"
        >
          Open map
        </a>
        {isDemo && <p className="mt-3">Demo: the venue is invented, so the map shows the city.</p>}
      </div>
    </article>
  );
}
