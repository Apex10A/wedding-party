import { formatDateLine } from "@/lib/dates";
import { isFeatureEnabled } from "@/lib/features";
import type { Site } from "@/lib/site-schema";
import { CountdownSticker } from "./countdown-sticker";
import { PhotoFrame } from "./photo-frame";
import { SectionTag } from "./section-tag";
import { Sticker } from "./sticker";
import { VinylSticker } from "./vinyl-sticker";

/**
 * The names fill the poster, so longer names get smaller type. Anton capitals are
 * at most about half as wide as the font size: 178 and 78 leave room for that.
 */
function nameSize(names: string[]): string {
  // NFD splits off tone marks and dots, which take no width, so they aren't counted.
  const length = Math.max(...names.map((n) => n.normalize("NFD").replace(/\p{M}/gu, "").length));
  return `min(${Math.min(30, 178 / length)}vw, ${Math.min(13, 78 / length)}rem)`;
}

/**
 * The poster builds itself on load: names first, because they matter most, then the
 * stickers, then the photo. It is all CSS, so it doesn’t wait for JavaScript.
 */
export function Hero({ site }: { site: Site }) {
  const names = site.coupleNames.split(" & ");
  const hasMarks = /\p{M}/u.test(site.coupleNames.normalize("NFD"));
  const dates = site.events.map((event) => event.startsAt);
  const cities = [...new Set(site.events.map((event) => event.city))];
  const showRsvp = isFeatureEnabled(site.features, "whatsappRsvp");

  return (
    <header className="overflow-x-clip bg-yellow text-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-gutter pt-6 pb-10 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col items-start">
          <div className="flex w-full items-center justify-between">
            <div className="motion-safe:animate-slam" style={{ animationDelay: "350ms" }}>
              <Sticker colours="bg-green text-cream">We’re getting married!</Sticker>
            </div>
            {showRsvp && (
              <a
                href="#rsvp"
                className="inline-flex min-h-11 items-center text-label font-bold uppercase underline underline-offset-4 lg:hidden"
              >
                RSVP
              </a>
            )}
          </div>
          <p
            lang={site.greeting.lang}
            className="mt-4 font-accent text-[1.625rem] leading-tight italic"
          >
            {site.greeting.text}
          </p>

          <div className="relative mt-3 w-full max-w-xl">
            <h1
              className={`font-display text-names uppercase ${hasMarks ? "leading-marks" : ""}`}
              style={{ fontSize: nameSize(names) }}
            >
              <span className="block origin-left motion-safe:animate-slam">{names[0]}</span>{" "}
              {/* This row is as tall as the sticker, so the sticker never covers a name. */}
              <span className="flex h-26 items-center font-accent text-8xl text-tomato italic">
                &amp;
              </span>{" "}
              <span
                className="block origin-left motion-safe:animate-slam"
                style={{ animationDelay: "150ms" }}
              >
                {names[1]}
              </span>
            </h1>
            <div
              className="absolute top-1/2 right-0 -translate-y-1/2 motion-safe:animate-slam sm:right-1/4"
              style={{ animationDelay: "500ms" }}
            >
              <CountdownSticker first={dates[0]} last={dates[dates.length - 1]} />
            </div>
          </div>

          <p className="mt-5 font-display text-[min(2.5rem,10.2vw)] leading-none uppercase">
            {formatDateLine(dates)}
          </p>
          <div className="mt-2 flex w-full max-w-xl items-center justify-between gap-4">
            <div>
              <p className="font-bold tracking-[0.12em] uppercase">{cities.join(" → ")}</p>
              <p className="mt-3 max-w-80 font-accent text-2xl leading-tight text-balance italic">
                {site.tagline}
              </p>
            </div>
            {isFeatureEnabled(site.features, "music") && site.playlistUrl && (
              <div
                className="flex flex-col items-center gap-2 motion-safe:animate-slam"
                style={{ animationDelay: "650ms" }}
              >
                <VinylSticker playlistUrl={site.playlistUrl} />
                <SectionTag feature="music" features={site.features} />
              </div>
            )}
          </div>
          <div className="mt-6 flex items-center gap-4">
            {showRsvp && (
              <a
                href="#rsvp"
                className="inline-flex min-h-13 items-center bg-ink px-6 whitespace-nowrap font-display text-xl tracking-wider text-yellow uppercase transition-colors hover:bg-green"
              >
                Get your ticket
              </a>
            )}
            <SectionTag feature="hero" features={site.features} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-10">
          {(site.heroPhoto || site.isDemo) && <PhotoFrame photo={site.heroPhoto} />}
          <p className="max-w-md text-center text-lg text-pretty">{site.hostLine}</p>
        </div>
      </div>
    </header>
  );
}
