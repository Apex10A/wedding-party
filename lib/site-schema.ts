import { z } from "zod";
import { FEATURES, TIERS } from "./features.ts";
import { SPOTIFY_PLAYLIST } from "./spotify.ts";

// Theme colours end up in a style attribute, so only plain hex is accepted.
const hexColour = z.string().regex(/^#[0-9a-f]{6}$/i, "Use a 6-digit hex colour");

export const themeSchema = z.strictObject({
  yellow: hexColour,
  ink: hexColour,
  green: hexColour,
  tomato: hexColour,
  cream: hexColour,
});

/** A phrase in a Nigerian language. `lang` tells screen readers how to say it. */
const localText = z.strictObject({ lang: z.enum(["yo", "ig", "ha"]), text: z.string().min(1) });

export const EVENT_KINDS = ["introduction", "traditional", "white"] as const;

export const eventSchema = z.strictObject({
  kind: z.enum(EVENT_KINDS),
  title: z.string().min(1),
  localTitle: localText.optional(),
  // The offset is required, so a time can never be read in the server's zone.
  startsAt: z.iso.datetime({ offset: true }),
  venue: z.string().min(1),
  city: z.string().min(1),
  // https only: this becomes a link, and a "javascript:" URL would run code.
  mapUrl: z.url({ protocol: /^https$/ }),
  dressCode: z.string().min(1),
  note: z.string().optional(),
  sort: z.int(),
});

// International format, digits only (2348012345678). Null: guest picks a contact.
const whatsappNumber = z.string().regex(/^[1-9]\d{9,14}$/).nullable();

export const asoEbiGroupSchema = z.strictObject({
  name: z.string().min(1),
  colourName: z.string().min(1),
  /** The two colours of the striped swatch. */
  stripes: z.tuple([hexColour, hexColour]),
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

const photoSchema = z.strictObject({
  src: z.string().startsWith("/photos/"),
  alt: z.string().min(1),
  width: z.int().positive(),
  height: z.int().positive(),
  caption: z.string().optional(),
});

const castMemberSchema = z.strictObject({
  name: z.string().min(1),
  role: z.string().min(1),
  line: z.string().min(1),
  /** Without a photo, the card shows the person's initial. */
  photo: photoSchema.optional(),
});

/** Words for the Nollywood-style title card, cast and credits. */
const filmSchema = z.strictObject({
  presenters: z.string().min(1),
  title: z.string().min(1),
  billing: z.string().min(1),
  rating: z.strictObject({ big: z.string().min(1).max(3), small: z.string().min(1) }),
  cast: z.array(castMemberSchema).min(1),
  credits: z.array(z.strictObject({ job: z.string().min(1), name: z.string().min(1) })).min(1),
  closing: z.string().min(1),
  closingPhrase: localText,
  hashtag: z.string().regex(/^#\w+$/),
});

const orikiSchema = z.strictObject({
  family: z.string().min(1),
  side: z.string().min(1),
  lines: z.array(localText.extend({ english: z.string().min(1) })).min(1),
});

export const siteSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** Fictional showcase site: labels invented details in the UI. */
  isDemo: z.boolean().default(false),
  // The poster hero puts each name on its own line, so it needs exactly two.
  coupleNames: z.string().regex(/^[^&]+ & [^&]+$/, "Use the form: Name & Name"),
  hostLine: z.string().min(1),
  greeting: localText,
  tagline: z.string().min(1),
  /** Words in the scrolling strip at the top. */
  marquee: z.array(z.string().min(1)).min(1),
  /** Null: the demo shows a "Your photo here" frame, a client site shows no frame. */
  heroPhoto: photoSchema.nullable(),
  rsvpWhatsapp: whatsappNumber,
  events: z.array(eventSchema).min(1),
  // Optional from here to the theme, because smaller packages have none of these.
  asoEbiGroups: z.array(asoEbiGroupSchema).default([]),
  gifts: giftsSchema.optional(),
  /** A public Spotify playlist, as copied from Share > Copy link. */
  playlistUrl: z.string().regex(SPOTIFY_PLAYLIST, "Use a Spotify playlist link").optional(),
  gallery: z.array(photoSchema).default([]),
  photoCredits: z.string().optional(),
  film: filmSchema.optional(),
  oriki: z.array(orikiSchema).default([]),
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
export type CastMember = z.infer<typeof castMemberSchema>;
export type Film = z.infer<typeof filmSchema>;
export type Photo = z.infer<typeof photoSchema>;
export type Site = z.infer<typeof siteSchema>;
