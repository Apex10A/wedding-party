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
          <dl className="space-y-6 py-4">
            {film.credits.map((credit) => (
              <div key={credit.job}>
                <dt className="text-label uppercase">{credit.job}</dt>
                <dd className="font-display text-2xl leading-snug text-balance uppercase">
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
