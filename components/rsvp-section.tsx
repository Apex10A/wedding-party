import type { Site } from "@/lib/site-schema";
import { BookletSection } from "./booklet-section";
import { RsvpButton } from "./rsvp-button";

export function RsvpSection({ site }: { site: Site }) {
  return (
    <BookletSection
      id="rsvp"
      title="Will you be there?"
      feature="whatsappRsvp"
      features={site.features}
      band="gold"
      colours="bg-primary text-paper"
    >
      <p className="max-w-md text-lg text-pretty">
        Send us your name and how many of you are coming, so there is a seat and a plate for
        everyone.
      </p>
      <RsvpButton site={site} />
      {site.rsvpWhatsapp === null && (
        <p>Demo: no number is set, so WhatsApp asks you to pick a contact.</p>
      )}
    </BookletSection>
  );
}
