import { z } from "zod";

// The database enforces the same limits. Checking here first gives guests a clear message.
const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .default("")
    .transform((text) => text || null);

/** Turns the RSVP form's fields into a row for the rsvps table. */
export const rsvpSchema = z
  .object({
    name: z.string().trim().min(1, "Please add your name.").max(100, "That name is too long."),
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
