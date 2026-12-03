import type { Site } from "@/lib/site-schema";
import { AsoOkeBand } from "./aso-oke";
import { RsvpButton } from "./rsvp-button";
import { SectionTag } from "./section-tag";

export function RsvpSection({ site }: { site: Site }) {
  return (
    <section aria-labelledby="rsvp" className="bg-primary text-paper">
      <AsoOkeBand variant="gold" />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-gutter py-section text-center">
        <SectionTag feature="whatsappRsvp" features={site.features} />
        <h2 id="rsvp" className="text-4xl leading-tight font-extrabold text-balance sm:text-5xl">
          Will you be there?
        </h2>
        <p className="max-w-md text-lg text-pretty">
          Send us your name and how many of you are coming, so there is a seat and a plate for
          everyone.
        </p>
        <RsvpButton site={site} />
        {site.rsvpWhatsapp === null && (
          <p>Demo: no number is set, so WhatsApp asks you to pick a contact.</p>
        )}
      </div>
    </section>
  );
}
