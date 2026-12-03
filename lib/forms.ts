import { z } from "zod";

// The database enforces the same limits. Checking here first gives guests a clear message.
const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .default("")
    .transform((text) => text || null);

const guestName = z
  .string()
  .trim()
  .min(1, "Please add your name.")
  .max(100, "That name is too long.");

/**
 * Accepts numbers the way people type them ("0803 123 4567", "+44 7700 900123") and
 * returns digits with the country code, which is what a wa.me link needs.
 */
const phone = z
  .string()
  .transform((text) =>
    text
      .replace(/[\s().-]/g, "")
      .replace(/^(\+|00)/, "")
      // A Nigerian number typed the local way.
      .replace(/^0(?=[789]\d{9}$)/, "234"),
  )
  .pipe(
    z.string().regex(/^[1-9]\d{9,14}$/, "Check the phone number. Outside Nigeria, add your country code."),
  );

/** Turns the RSVP form's fields into a row for the rsvps table. */
export const rsvpSchema = z
  .object({
    name: guestName,
    attending: z.enum(["yes", "no"], "Are you coming? Pick one."),
    partySize: z.coerce.number().int().min(1).max(10).catch(1),
    message: optionalText(500, "Please keep your message under 500 characters."),
  })
  .transform(({ name, attending, partySize, message }) => ({
    name,
    attending: attending === "yes",
    party_size: attending === "yes" ? partySize : 0,
    message,
  }));

/** Turns the song form's one field into a row for the song_requests table. */
export const songSchema = z.object({
  song: z.string().trim().min(1, "Type a song first.").max(120, "Please keep it under 120 characters."),
});

/** Turns the aso-ebi order form's fields into a row for the aso_ebi_orders table. */
export const orderSchema = z
  .object({
    group: z.string().min(1).max(100),
    name: guestName,
    phone,
    quantity: z.coerce.number().int().min(1).max(20).catch(1),
  })
  .transform(({ group, ...row }) => ({ group_name: group, ...row }));
