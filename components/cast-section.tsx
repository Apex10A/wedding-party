import Image from "next/image";
import type { SiteFeatures } from "@/lib/features";
import type { CastMember, Film } from "@/lib/site-schema";
import { PosterSection } from "./poster-section";
import { Rays } from "./rays";

const RAY_COLOURS = ["tomato", "green", "ink", "tomato", "green"] as const;

function CastCard({ member, index }: { member: CastMember; index: number }) {
  const { name, role, line, photo } = member;

  return (
    <article className="flex h-full flex-col border-2 border-ink bg-ink text-cream">
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 360px, 72vw"
          className="aspect-square w-full object-cover"
        />
      ) : (
        <div aria-hidden="true">
          <Rays colour={RAY_COLOURS[index % RAY_COLOURS.length]} className="aspect-square text-[min(22vw,7rem)]">
            {/* NFC keeps a letter and its dot below together, as in "Ọ". */}
            {[...name.normalize("NFC")][0]}
          </Rays>
        </div>
      )}
      <div className="p-3 sm:p-4">
        <h3 className="font-display text-2xl leading-snug text-yellow uppercase">{name}</h3>
        <p className="font-accent text-lg leading-tight italic">as {role}</p>
        <p className="mt-2 text-sm">{line}</p>
      </div>
    </article>
  );
}

export function CastSection({ film, features }: { film: Film; features: SiteFeatures }) {
  return (
    <PosterSection
      id="cast"
      title="Meet the cast"
      feature="titleCard"
      features={features}
      colours="bg-cream text-ink"
    >
      <p className="lg:hidden">Swipe to meet everyone.</p>
      {/* Phones get a swipe row: plain scrolling with snap points, so it needs no
          JavaScript. The side padding lets the first and last card reach the middle.
          tabIndex: keyboard users scroll it with the arrow keys. */}
      <ul
        tabIndex={0}
        aria-labelledby="cast-title"
        className="-mx-gutter flex snap-x snap-mandatory gap-4 self-stretch overflow-x-auto px-[calc(50vw-var(--card)/2)] py-4 [--card:min(72vw,20rem)] [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:p-0"
      >
        {film.cast.map((member, index) => (
          <li key={member.name} className="swipe-card w-(--card) shrink-0 snap-center lg:w-auto">
            <CastCard member={member} index={index} />
          </li>
        ))}
      </ul>
    </PosterSection>
  );
}
