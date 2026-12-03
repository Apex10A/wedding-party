import Image from "next/image";
import type { Photo, Site } from "@/lib/site-schema";
import { PhotoPlaceholder } from "./photo-placeholder";
import { PosterSection } from "./poster-section";

const DEMO_FRAMES = [
  { caption: "The proposal", rays: "green" },
  { caption: "Pre-wedding shoot", rays: "ink" },
  { caption: "With the family", rays: "ink" },
  { caption: "Aso-ebi squad", rays: "green" },
] as const;

const TILTS = ["-rotate-3", "rotate-2", "rotate-3", "-rotate-2"];

function Polaroid({ photo, caption, index }: { photo?: Photo; caption?: string; index: number }) {
  return (
    <figure
      className={`border-2 border-ink bg-cream p-2 text-ink shadow-poster transition-transform hover:rotate-0 ${TILTS[index % TILTS.length]}`}
    >
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 260px, 45vw"
          className="aspect-square w-full border-2 border-ink object-cover"
        />
      ) : (
        <PhotoPlaceholder
          rays={DEMO_FRAMES[index % DEMO_FRAMES.length].rays}
          className="aspect-square text-[min(1.25rem,4.5vw)]"
        />
      )}
      <figcaption className="grid min-h-12 place-items-center pt-1 text-center font-accent text-lg leading-tight italic">
        {caption}
      </figcaption>
    </figure>
  );
}

export function GallerySection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="gallery"
      title="Picture time"
      feature="gallery"
      features={site.features}
      colours="overflow-x-clip bg-tomato text-cream"
    >
      <ul className="grid w-full grid-cols-2 gap-x-5 gap-y-7 lg:grid-cols-4 lg:gap-8">
        {site.gallery.length > 0
          ? site.gallery.map((photo, index) => (
              <li key={photo.src}>
                <Polaroid photo={photo} caption={photo.caption} index={index} />
              </li>
            ))
          : DEMO_FRAMES.map((frame, index) => (
              <li key={frame.caption}>
                <Polaroid caption={frame.caption} index={index} />
              </li>
            ))}
      </ul>
    </PosterSection>
  );
}
