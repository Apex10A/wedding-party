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

export function asoEbiMessage(
  coupleNames: string,
  group: { name: string; colourName: string; fabricNote: string },
): string {
  return [
    `Hello! I would like to order aso-ebi for the wedding of ${coupleNames}.`,
    "",
    `Group: ${group.name}`,
    `Colour: ${group.colourName}`,
    `Fabric: ${group.fabricNote}`,
    "My name: ",
    "How many sets: ",
  ].join("\n");
}
