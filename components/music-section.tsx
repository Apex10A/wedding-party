import type { Site } from "@/lib/site-schema";
import { PosterSection } from "./poster-section";
import { Playlist } from "./playlist";

export function MusicSection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="music"
      title="Warm up for the dance floor"
      feature="music"
      features={site.features}
      colours="bg-cream text-ink"
    >
      <p className="max-w-md text-lg text-pretty">
        Songs you will hear on the day. They play from YouTube and use your data. The first one can
        take a few seconds to appear.
      </p>
      <Playlist songs={site.playlist} />
    </PosterSection>
  );
}
