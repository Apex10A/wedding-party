import type { Site } from "@/lib/site-schema";
import { PosterCard } from "./poster-card";
import { SongRequestDemo } from "./song-request-demo";

/** MOCK form inside, so the page shows this card on the demo only until step 5. */
export function DjCard({ site }: { site: Site }) {
  return (
    <PosterCard
      id="music"
      title="DJ request line"
      feature="music"
      features={site.features}
      colours="bg-ink text-cream"
    >
      <p>What song will get you on the dance floor? Tell the DJ.</p>
      <SongRequestDemo />
    </PosterCard>
  );
}
