import { TIER_LABELS, type Tier } from "@/lib/features";

/** Demo label showing which package includes a section. Takes the section's text colour. */
export function TierTag({ tier }: { tier: Tier }) {
  return (
    <span className="inline-block rounded-full border-2 border-current px-2.5 py-0.5 text-label font-bold uppercase">
      {TIER_LABELS[tier]}
    </span>
  );
}
