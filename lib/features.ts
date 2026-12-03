/**
 * Package tiers as feature flags.
 *
 * A package is only a starting set of flags, so every client runs the same code.
 * `overrides` handles one-off deals ("Standard, plus the livestream").
 */
export const TIERS = ["starter", "standard", "premium"] as const;
export type Tier = (typeof TIERS)[number];

export const TIER_LABELS: Record<Tier, string> = {
  starter: "Starter",
  standard: "Standard",
  premium: "Premium",
};

/** Each feature and the cheapest package that includes it. */
export const FEATURE_TIERS = {
  hero: "starter",
  events: "starter",
  dressCode: "starter",
  whatsappRsvp: "starter",
  asoEbi: "standard",
  gifts: "standard",
  gallery: "standard",
  music: "standard",
  rsvpDashboard: "standard",
  titleCard: "premium",
  oriki: "premium",
  guestLinks: "premium",
  qrCheckIn: "premium",
  csvExport: "premium",
  livestream: "premium",
  languageToggle: "premium",
} as const satisfies Record<string, Tier>;

export type Feature = keyof typeof FEATURE_TIERS;
export const FEATURES = Object.keys(FEATURE_TIERS) as Feature[];

/** Shape of the `sites.features` jsonb column. */
export type SiteFeatures = {
  tier: Tier;
  overrides: Partial<Record<Feature, boolean>>;
  /** Demo only: label each section with the package that includes it. */
  showTierTags: boolean;
};

export function tierIncludes(tier: Tier, feature: Feature): boolean {
  return TIERS.indexOf(tier) >= TIERS.indexOf(FEATURE_TIERS[feature]);
}

export function isFeatureEnabled(
  features: Pick<SiteFeatures, "tier" | "overrides">,
  feature: Feature,
): boolean {
  // `??`, not `||`: an explicit `false` must be able to switch a feature off.
  return features.overrides[feature] ?? tierIncludes(features.tier, feature);
}
