import { AsoEbiSection } from "@/components/aso-ebi-section";
import { AsoOkeDefs } from "@/components/aso-oke";
import { EventChapter } from "@/components/event-chapter";
import { GiftsSection } from "@/components/gifts-section";
import { Hero } from "@/components/hero";
import { MusicSection } from "@/components/music-section";
import { RsvpSection } from "@/components/rsvp-section";
import { SectionTag } from "@/components/section-tag";
import { isFeatureEnabled } from "@/lib/features";
import { getSite } from "@/lib/site";

export default async function Invitation() {
  const site = await getSite();
  const events = site.events.toSorted((a, b) => a.sort - b.sort);
  // The last ceremony is the one the hero counts down to.
  const mainEvent = events[events.length - 1];

  return (
    <>
      <AsoOkeDefs />
      {isFeatureEnabled(site.features, "hero") && <Hero site={site} mainEvent={mainEvent} />}
      <main>
        {isFeatureEnabled(site.features, "events") && (
          <section aria-labelledby="events">
            <div className="flex flex-col items-center gap-4 bg-ink px-gutter py-12 text-center text-cream">
              <SectionTag feature="events" features={site.features} />
              <h2 id="events" className="text-4xl font-display uppercase sm:text-5xl">
                Order of events
              </h2>
            </div>
            {events.map((event) => (
              <EventChapter
                key={event.kind}
                event={event}
                showDressCode={isFeatureEnabled(site.features, "dressCode")}
                isDemo={site.isDemo}
              />
            ))}
          </section>
        )}
        {isFeatureEnabled(site.features, "asoEbi") && site.asoEbiGroups.length > 0 && (
          <AsoEbiSection site={site} />
        )}
        {isFeatureEnabled(site.features, "whatsappRsvp") && <RsvpSection site={site} />}
        {isFeatureEnabled(site.features, "gifts") && site.gifts && (
          <GiftsSection site={site} gifts={site.gifts} />
        )}
        {isFeatureEnabled(site.features, "music") && site.playlist.length > 0 && (
          <MusicSection site={site} />
        )}
      </main>
      {site.isDemo && (
        <footer className="bg-ink px-gutter py-8 text-center text-cream">
          <p>Demo invitation. The couple, families and venues are fictional, and the
            illustration is a placeholder.</p>
        </footer>
      )}
    </>
  );
}
