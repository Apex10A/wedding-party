import type { Site } from "@/lib/site-schema";
import { PosterCard } from "./poster-card";
import { SongRequestForm } from "./song-request-form";

export function DjCard({ site }: { site: Site }) {
  return (
    <PosterCard
      id="music"
      title="DJ request line"
      feature="music"
      features={site.features}
      colours="bg-ink text-cream"
    >
      <SongRequestForm />
    </PosterCard>
  );
}
