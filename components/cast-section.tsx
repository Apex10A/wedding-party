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
          sizes="(min-width: 1024px) 360px, 45vw"
          className="aspect-square w-full object-cover"
        />
      ) : (
        <div aria-hidden="true">
          <Rays colour={RAY_COLOURS[index % RAY_COLOURS.length]} className="aspect-square text-[min(13vw,7rem)]">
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
      <ul className="grid w-full grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
        {film.cast.map((member, index) => (
          <li key={member.name}>
            <CastCard member={member} index={index} />
          </li>
        ))}
      </ul>
    </PosterSection>
  );
}
