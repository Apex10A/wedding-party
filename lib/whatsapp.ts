/**
 * Builds a click-to-chat link. With no number, WhatsApp opens its contact picker
 * with the message filled in, so the demo works without messaging a stranger.
 */
export function whatsappLink(number: string | null, message: string): string {
  return `https://wa.me/${number ?? ""}?text=${encodeURIComponent(message)}`;
}

export function rsvpMessage(coupleNames: string): string {
  return [
    `Hello! I am replying to the invitation from ${coupleNames}.`,
    "",
    "My name: ",
    "Attending (yes/no): ",
    "Number of guests: ",
  ].join("\n");
}
