import type { Site } from "@/lib/site-schema";
import { Playlist } from "./playlist";
import { PosterCard } from "./poster-card";
import { SongRequestDemo } from "./song-request-demo";

function Vinyl() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="size-16 shrink-0 fill-none stroke-yellow">
      <circle cx="32" cy="32" r="30" strokeWidth="2" />
      <circle cx="32" cy="32" r="22" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="11" className="fill-tomato stroke-none" />
      <circle cx="32" cy="32" r="2.5" className="fill-ink stroke-none" />
    </svg>
  );
}

export function DjCard({ site }: { site: Site }) {
  return (
    <PosterCard
      id="music"
      title="DJ request line"
      feature="music"
      features={site.features}
      colours="bg-ink text-cream"
      icon={<Vinyl />}
    >
      <Playlist songs={site.playlist} />
      {/* Client sites get the form once it can really save (step 5). */}
      {site.isDemo && <SongRequestDemo />}
    </PosterCard>
  );
}
