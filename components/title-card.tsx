import type { SiteFeatures } from "@/lib/features";
import type { Film } from "@/lib/site-schema";
import { SectionTag } from "./section-tag";
import { Sticker } from "./sticker";

/**
 * Nollywood opening. Guests scroll past it instead of tapping through it, so the
 * invitation itself is never hidden behind an intro.
 */
export function TitleCard({ film, features }: { film: Film; features: SiteFeatures }) {
  return (
    <section
      aria-label="Film title card"
      className="sunburst overflow-clip text-cream [--ray-gap:var(--theme-ink)] [--ray:color-mix(in_srgb,var(--theme-tomato)_28%,var(--theme-ink))]"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-gutter py-8 text-center sm:py-14">
        <p className="font-accent text-xl text-balance italic sm:text-2xl">{film.presenters}</p>
        <p className="mt-4 max-w-[5.2em] -rotate-2 font-display text-[min(18.5vw,11rem)] leading-none text-balance text-yellow uppercase text-shadow-[0.05em_0.05em_0_var(--theme-tomato)] motion-safe:animate-slam">
          {film.title}
        </p>
        <div className="mt-6 flex w-full max-w-2xl items-center justify-between gap-5 text-left">
          <div>
            <p className="text-label font-bold text-balance uppercase">{film.billing}</p>
            <div className="mt-3">
              <SectionTag feature="titleCard" features={features} />
            </div>
          </div>
          <Sticker shape="round" colours="shrink-0 bg-cream text-ink">
            <span className="text-xs tracking-widest">Rated</span>{" "}
            <span className="text-4xl leading-none">{film.rating.big}</span>{" "}
            <span className="max-w-20 text-xs leading-tight tracking-wider">{film.rating.small}</span>
          </Sticker>
        </div>
      </div>
    </section>
  );
}
