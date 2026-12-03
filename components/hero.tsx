import { isFeatureEnabled } from "@/lib/features";
import type { Site, WeddingEvent } from "@/lib/site-schema";
import { Countdown } from "./countdown";
import { RsvpButton } from "./rsvp-button";
import { Stage } from "./stage";

export function Hero({ site, mainEvent }: { site: Site; mainEvent: WeddingEvent }) {
  return (
    <header className="bg-primary text-center text-paper">
      <Stage site={site} date={mainEvent.startsAt} />
      <div className="flex flex-col items-center gap-8 px-gutter py-section">
        <p className="max-w-md text-xl text-pretty">{site.hostLine}</p>
        <Countdown target={mainEvent.startsAt} />
        {isFeatureEnabled(site.features, "whatsappRsvp") && <RsvpButton site={site} />}
      </div>
    </header>
  );
}
