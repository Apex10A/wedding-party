import type { AsoEbiGroup } from "@/lib/site-schema";
import { asoEbiMessage, whatsappLink } from "@/lib/whatsapp";

/** One aso-ebi group: its two colours as cloth stripes, the fabric, and an order link. */
export function ColourCard({ group, coupleNames }: { group: AsoEbiGroup; coupleNames: string }) {
  const [first, second] = group.stripes;

  return (
    // The cream border keeps dark stripes visible on the dark section.
    <article className="flex h-full flex-col border-2 border-cream bg-cream text-ink">
      <div
        className="h-10"
        style={{
          background: `repeating-linear-gradient(90deg, ${first} 0 20px, ${second} 20px 40px)`,
        }}
      />
      <div className="flex grow items-center justify-between gap-3 p-4">
        <div>
          <p className="text-label font-bold uppercase">{group.name}</p>
          <h3 className="font-display text-2xl uppercase">{group.colourName}</h3>
          <p className="mt-1 text-sm">{group.fabricNote}</p>
          <p className="text-sm">{group.vendorName}</p>
        </div>
        <a
          href={whatsappLink(group.vendorWhatsapp, asoEbiMessage(coupleNames, group))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order on WhatsApp: ${group.name}`}
          className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold underline underline-offset-4 hover:decoration-4"
        >
          Order
        </a>
      </div>
    </article>
  );
}
