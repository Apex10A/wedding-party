import type { Site } from "@/lib/site-schema";
import { BookletSection } from "./booklet-section";
import { Playlist } from "./playlist";

export function MusicSection({ site }: { site: Site }) {
  return (
    <BookletSection
      id="music"
      title="Warm up for the dance floor"
      feature="music"
      features={site.features}
      band="emerald"
      colours="bg-paper text-primary"
    >
      <p className="max-w-md text-lg text-pretty">
        Songs you will hear on the day. They play from YouTube and use your data. The first one can
        take a few seconds to appear.
      </p>
      <Playlist songs={site.playlist} />
    </BookletSection>
  );
}
