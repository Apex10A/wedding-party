import { AsoEbiSection } from "@/components/aso-ebi-section";
import { DjCard } from "@/components/dj-card";
import { EventsSection } from "@/components/events-section";
import { GallerySection } from "@/components/gallery-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { RsvpSection } from "@/components/rsvp-section";
import { SprayCard } from "@/components/spray-card";
import { isFeatureEnabled } from "@/lib/features";
import { getSite } from "@/lib/site";

export default async function Invitation() {
  const site = await getSite();
  const gifts = isFeatureEnabled(site.features, "gifts") ? site.gifts : undefined;
  // Client sites get the request form once it can really save (step 5).
  const showDjCard = isFeatureEnabled(site.features, "music") && site.isDemo;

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
        {(gifts || showDjCard) && (
          <div className="bg-yellow">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-gutter pb-section lg:grid-cols-2">
              {gifts && <SprayCard site={site} gifts={gifts} />}
              {showDjCard && <DjCard site={site} />}
            </div>
          </div>
        )}
        {isFeatureEnabled(site.features, "gallery") && (site.gallery.length > 0 || site.isDemo) && (
          <GallerySection site={site} />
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
