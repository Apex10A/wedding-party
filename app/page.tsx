import { AsoEbiSection } from "@/components/aso-ebi-section";
import { EventsSection } from "@/components/events-section";
import { GiftsSection } from "@/components/gifts-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { MusicSection } from "@/components/music-section";
import { RsvpSection } from "@/components/rsvp-section";
import { isFeatureEnabled } from "@/lib/features";
import { getSite } from "@/lib/site";

export default async function Invitation() {
  const site = await getSite();

  return (
    <>
      <Marquee words={site.marquee} />
      {isFeatureEnabled(site.features, "hero") && <Hero site={site} />}
      <main>
        {isFeatureEnabled(site.features, "events") && <EventsSection site={site} />}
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
          <p>Demo invitation. The couple, families and venues are fictional.</p>
        </footer>
      )}
    </>
  );
}
