import type { Site } from "@/lib/site-schema";
import { asoEbiMessage, whatsappLink } from "@/lib/whatsapp";
import { BookletSection } from "./booklet-section";
import { FabricSwatch } from "./fabric-swatch";

export function AsoEbiSection({ site }: { site: Site }) {
  return (
    <BookletSection
      id="aso-ebi"
      title="Aso-ebi"
      feature="asoEbi"
      features={site.features}
      band="emerald"
      colours="bg-ink text-cream"
    >
      <p className="max-w-md text-lg text-pretty">
        Find your group, then order straight from the vendor.
      </p>
      <ul className="mt-4 w-full space-y-6 text-left">
        {site.asoEbiGroups.map((group) => (
          <li key={group.name} className="flex gap-4">
            <FabricSwatch group={group} />
            <div className="py-1">
              <h3 className="text-2xl leading-tight font-bold">{group.name}</h3>
              <p className="text-lg text-yellow">{group.colourName}</p>
              <p className="mt-2">{group.fabricNote}</p>
              <p>{group.vendorName}</p>
              <a
                href={whatsappLink(group.vendorWhatsapp, asoEbiMessage(site.coupleNames, group))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order on WhatsApp: ${group.name}`}
                className="mt-3 inline-block border-2 border-yellow px-3 py-2.5 font-bold transition-colors hover:bg-yellow hover:text-ink"
              >
                Order on WhatsApp
              </a>
            </div>
          </li>
        ))}
      </ul>
      {site.isDemo && <p>Demo: the vendors and prices are invented.</p>}
    </BookletSection>
  );
}
