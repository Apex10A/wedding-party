import type { Site } from "@/lib/site-schema";
import { rsvpMessage, whatsappLink } from "@/lib/whatsapp";
import { PosterSection } from "./poster-section";

export function RsvpSection({ site }: { site: Site }) {
  return (
    <PosterSection
      id="rsvp"
      title="Will you be there?"
      feature="whatsappRsvp"
      features={site.features}
      colours="bg-yellow text-ink [&_h2]:text-6xl [&_h2]:leading-none"
    >
      <p>Tell us on WhatsApp, and say how many are coming with you.</p>
      <a
        href={whatsappLink(site.rsvpWhatsapp, rsvpMessage(site.coupleNames))}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14.5 w-full max-w-xl items-center justify-center gap-2.5 bg-ink px-6 font-display text-xl tracking-wider text-yellow uppercase transition-colors hover:bg-green"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-6 fill-none stroke-current stroke-2"
          strokeLinejoin="round"
        >
          <path d="M4 5h16v11H9l-5 4z" />
        </svg>
        RSVP on WhatsApp
      </a>
      {site.rsvpWhatsapp === null && (
        <p>Demo: no number is set, so WhatsApp asks you to pick a contact.</p>
      )}
    </PosterSection>
  );
}
