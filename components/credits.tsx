import type { SiteFeatures } from "@/lib/features";
import type { Film } from "@/lib/site-schema";
import { CreditsRoll } from "./credits-roll";
import { SectionTag } from "./section-tag";

export function Credits({ film, features }: { film: Film; features: SiteFeatures }) {
  return (
    <section aria-labelledby="credits-title" className="lazy-section bg-ink text-cream">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-gutter py-section text-center">
        <SectionTag feature="titleCard" features={features} />
        <CreditsRoll>
          <dl className="space-y-14 py-4">
            {film.credits.map((credit) => (
              <div key={credit.job}>
                <dt className="text-sm font-bold tracking-[0.12em] text-yellow uppercase">{credit.job}</dt>
                <dd className="mt-2 font-display text-[min(11vw,4rem)] leading-[1.1] text-balance uppercase">
                  {credit.name}
                </dd>
              </div>
            ))}
          </dl>
        </CreditsRoll>
        <h2
          id="credits-title"
          className="mt-6 font-display text-[min(14vw,5.5rem)] leading-none text-balance text-yellow uppercase"
        >
          {film.closing}
        </h2>
        <p lang={film.closingPhrase.lang} className="font-accent text-3xl italic">
          {film.closingPhrase.text}
        </p>
        <p className="font-bold text-yellow">{film.hashtag}</p>
      </div>
    </section>
  );
}
