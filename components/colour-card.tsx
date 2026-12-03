import Image from "next/image";
import type { AsoEbiGroup } from "@/lib/site-schema";
import { asoEbiMessage, whatsappLink } from "@/lib/whatsapp";

/**
 * One aso-ebi group: the outfit, its two colours as cloth stripes, and an order link.
 * The photo sits beside the text on phones, so all the groups fit in one short scroll.
 */
export function ColourCard({ group, coupleNames }: { group: AsoEbiGroup; coupleNames: string }) {
  const [first, second] = group.stripes;
  const { photo } = group;

  return (
    // The cream border keeps dark stripes visible on the dark section.
    <article
      className={`flex h-full border-2 border-cream bg-cream text-ink lg:flex-col ${photo ? "" : "flex-col"}`}
    >
      {photo && (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 360px, 45vw"
          className="aspect-4/5 w-[46%] shrink-0 object-cover lg:w-full"
        />
      )}
      <div className="flex min-w-0 grow flex-col">
        <div
          className={photo ? "h-5" : "h-10"}
          style={{
            background: `repeating-linear-gradient(90deg, ${first} 0 20px, ${second} 20px 40px)`,
          }}
        />
        <div className="flex grow flex-col items-start justify-between gap-4 p-4">
          <div>
            <p className="text-label font-bold uppercase">{group.name}</p>
            <h3 className="mt-1 font-display text-3xl leading-tight uppercase">{group.colourName}</h3>
            <p className="mt-2 text-sm">{group.fabricNote}</p>
          </div>
          <a
            href={whatsappLink(group.vendorWhatsapp, asoEbiMessage(coupleNames, group))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order for ${group.name} from ${group.vendorName}, on WhatsApp`}
            className="inline-flex min-h-11 items-center bg-ink px-5 font-display tracking-wider text-yellow uppercase transition-colors hover:bg-green"
          >
            Order
          </a>
        </div>
      </div>
    </article>
  );
}
