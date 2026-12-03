import { AsoEbiSection } from "@/components/aso-ebi-section";
import { CastSection } from "@/components/cast-section";
import { Credits } from "@/components/credits";
import { DjCard } from "@/components/dj-card";
import { EventsSection } from "@/components/events-section";
import { GallerySection } from "@/components/gallery-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { OrikiSection } from "@/components/oriki-section";
import { RsvpSection } from "@/components/rsvp-section";
import { SprayCard } from "@/components/spray-card";
import { TitleCard } from "@/components/title-card";
import { isFeatureEnabled } from "@/lib/features";
import { getSite } from "@/lib/site";

export default async function Invitation() {
  const site = await getSite();
  const gifts = isFeatureEnabled(site.features, "gifts") ? site.gifts : undefined;
  const film = isFeatureEnabled(site.features, "titleCard") ? site.film : undefined;
  // Client sites get the request form once it can really save (step 5).
  const showDjCard = isFeatureEnabled(site.features, "music") && site.isDemo;

  return (
    <>
      <Marquee words={site.marquee} />
      {isFeatureEnabled(site.features, "hero") && <Hero site={site} />}
      <main>
        {isFeatureEnabled(site.features, "oriki") && site.oriki.length > 0 && (
          <OrikiSection site={site} />
        )}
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
        {film && (
          <>
            <TitleCard film={film} features={site.features} />
            <CastSection film={film} features={site.features} />
          </>
        )}
        {isFeatureEnabled(site.features, "gallery") && (site.gallery.length > 0 || site.isDemo) && (
          <GallerySection site={site} />
        )}
        {film && <Credits film={film} features={site.features} />}
      </main>
      {(site.isDemo || site.photoCredits) && (
        <footer className="bg-ink px-gutter py-8 text-center text-cream">
          {site.isDemo && (
            <p>
              Demo invitation. The couple, families, cast and venues are fictional, and the
              pictures are stock photos.
            </p>
          )}
          {site.photoCredits && <p className="mt-2 text-sm">{site.photoCredits}</p>}
        </footer>
      )}
    </>
  );
}
