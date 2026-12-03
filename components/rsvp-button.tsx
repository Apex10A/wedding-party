import type { Site } from "@/lib/site-schema";
import { rsvpMessage, whatsappLink } from "@/lib/whatsapp";

export function RsvpButton({ site }: { site: Site }) {
  return (
    <a
      href={whatsappLink(site.rsvpWhatsapp, rsvpMessage(site.coupleNames))}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-yellow px-8 py-3.5 text-lg font-bold text-ink transition-colors hover:bg-cream"
    >
      RSVP on WhatsApp
    </a>
  );
}
