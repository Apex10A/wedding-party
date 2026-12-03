import { z } from "zod";
import { FEATURES, TIERS } from "./features.ts";

// Theme colours end up in a style attribute, so only plain hex is accepted.
const hexColour = z.string().regex(/^#[0-9a-f]{6}$/i, "Use a 6-digit hex colour");

export const themeSchema = z.strictObject({
  primary: hexColour,
  gold: hexColour,
  paper: hexColour,
  ink: hexColour,
  accent: hexColour,
});

export const siteSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  coupleNames: z.string().min(1),
  theme: themeSchema,
  features: z.strictObject({
    tier: z.enum(TIERS),
    // partialRecord: any subset of features, but a misspelt key is an error.
    overrides: z.partialRecord(z.enum(FEATURES), z.boolean()).default({}),
    showTierTags: z.boolean().default(false),
  }),
});

export type Theme = z.infer<typeof themeSchema>;
export type Site = z.infer<typeof siteSchema>;
