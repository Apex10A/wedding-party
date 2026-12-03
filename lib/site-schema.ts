import { z } from "zod";
import { FEATURES, TIERS } from "./features.ts";

// Theme colours end up in a style attribute, so only plain hex is accepted.
const hexColour = z.string().regex(/^#[0-9a-f]{6}$/i, "Use a 6-digit hex colour");

export const themeSchema = z.strictObject({
  yellow: hexColour,
  ink: hexColour,
  green: hexColour,
  tomato: hexColour,
  cream: hexColour,
});

export const EVENT_KINDS = ["introduction", "traditional", "white"] as const;

export const eventSchema = z.strictObject({
  kind: z.enum(EVENT_KINDS),
  title: z.string().min(1),
  // The offset is required, so a time can never be read in the server's zone.
  startsAt: z.iso.datetime({ offset: true }),
  venue: z.string().min(1),
  // https only: this becomes a link, and a "javascript:" URL would run code.
  mapUrl: z.url({ protocol: /^https$/ }),
  dressCode: z.string().min(1),
  note: z.string().optional(),
  sort: z.int(),
});

// International format, digits only (2348012345678). Null: guest picks a contact.
const whatsappNumber = z.string().regex(/^[1-9]\d{9,14}$/).nullable();

export const FABRICS = ["lace", "aso-oke", "ankara", "adire"] as const;

export const asoEbiGroupSchema = z.strictObject({
  name: z.string().min(1),
  colourName: z.string().min(1),
  colourHex: hexColour,
  /** Picks the pattern drawn on the swatch. */
  fabric: z.enum(FABRICS),
  fabricNote: z.string().min(1),
  vendorName: z.string().min(1),
  vendorWhatsapp: whatsappNumber,
});

export const giftsSchema = z.strictObject({
  message: z.string().min(1),
  bankName: z.string().min(1),
  accountName: z.string().min(1),
  // Nigerian (NUBAN) account numbers are always 10 digits.
  accountNumber: z.string().regex(/^\d{10}$/),
});

export const songSchema = z.strictObject({
  title: z.string().min(1),
  artist: z.string().min(1),
  youtubeId: z.string().regex(/^[\w-]{11}$/),
});

export const siteSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** Fictional showcase site: labels invented details in the UI. */
  isDemo: z.boolean().default(false),
  coupleNames: z.string().min(1),
  hostLine: z.string().min(1),
  /** Full-length cut-out of the couple: an illustration or a photo with no background. */
  heroArt: z.strictObject({
    src: z.string().startsWith("/art/"),
    alt: z.string().min(1),
    width: z.int().positive(),
    height: z.int().positive(),
  }),
  rsvpWhatsapp: whatsappNumber,
  events: z.array(eventSchema).min(1),
  // Optional, because Starter sites have none of these.
  asoEbiGroups: z.array(asoEbiGroupSchema).default([]),
  gifts: giftsSchema.optional(),
  playlist: z.array(songSchema).default([]),
  theme: themeSchema,
  features: z.strictObject({
    tier: z.enum(TIERS),
    // partialRecord: any subset of features, but a misspelt key is an error.
    overrides: z.partialRecord(z.enum(FEATURES), z.boolean()).default({}),
    showTierTags: z.boolean().default(false),
  }),
});

export type Theme = z.infer<typeof themeSchema>;
export type WeddingEvent = z.infer<typeof eventSchema>;
export type AsoEbiGroup = z.infer<typeof asoEbiGroupSchema>;
export type Gifts = z.infer<typeof giftsSchema>;
export type Song = z.infer<typeof songSchema>;
export type Site = z.infer<typeof siteSchema>;
