import type { Site } from "@/lib/site-schema";
import { ColourCard } from "./colour-card";
import { PosterSection } from "./poster-section";

export function AsoEbiSection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="aso-ebi"
      title="Pick your colour"
      feature="asoEbi"
      features={site.features}
      colours="bg-ink text-cream [&_h2]:text-yellow"
    >
      <ul className="grid w-full gap-4 lg:grid-cols-3">
        {site.asoEbiGroups.map((group) => (
          <li key={group.name}>
            <ColourCard group={group} coupleNames={site.coupleNames} />
          </li>
        ))}
      </ul>
    </PosterSection>
  );
}
