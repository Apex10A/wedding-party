import { isFeatureEnabled } from "@/lib/features";
import type { Site } from "@/lib/site-schema";
import { PosterSection } from "./poster-section";
import { Ticket } from "./ticket";

export function EventsSection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="events"
      title="The line-up"
      feature="events"
      features={site.features}
      colours="bg-yellow text-ink"
    >
      <ol className="grid w-full gap-6 lg:grid-cols-3">
        {site.events.map((event, index) => (
          <li key={event.kind}>
            <Ticket
              event={event}
              index={index}
              showDressCode={isFeatureEnabled(site.features, "dressCode")}
            />
          </li>
        ))}
      </ol>
      {site.isDemo && <p>Demo: the venues are invented, so each map shows the city.</p>}
    </PosterSection>
  );
}
