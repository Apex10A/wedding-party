import type { Site } from "@/lib/site-schema";
import { PosterSection } from "./poster-section";

export function OrikiSection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="families"
      title="Hail the families"
      feature="oriki"
      features={site.features}
      colours="bg-green text-cream [&_h2]:text-yellow"
    >
      <p>Every family walks in with its own praise.</p>
      <div className="grid w-full gap-10 md:grid-cols-2">
        {site.oriki.map((oriki) => (
          <article key={oriki.family} className="border-t-2 border-dashed border-cream pt-5">
            <p className="text-label font-bold uppercase">{oriki.side}</p>
            <h3 className="font-display text-title leading-marks text-yellow uppercase">
              {oriki.family}
            </h3>
            {oriki.lines.map((line) => (
              <p key={line.text} className="mt-4">
                <span lang={line.lang} className="block font-accent text-[1.625rem] leading-tight italic">
                  {line.text}
                </span>
                <span className="mt-1 block">{line.english}</span>
              </p>
            ))}
          </article>
        ))}
      </div>
      {site.isDemo && (
        <p>Demo: sample lines for invented families. Yours would come from your own elders.</p>
      )}
    </PosterSection>
  );
}
