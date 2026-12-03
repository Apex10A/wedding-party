import { FEATURE_TIERS, type Feature, type SiteFeatures } from "@/lib/features";
import { TierTag } from "./tier-tag";

/** Shows which package a section belongs to. Renders nothing on client sites. */
export function SectionTag({ feature, features }: { feature: Feature; features: SiteFeatures }) {
  return features.showTierTags ? <TierTag tier={FEATURE_TIERS[feature]} /> : null;
}
