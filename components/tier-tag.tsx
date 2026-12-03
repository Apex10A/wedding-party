import { TIER_LABELS, type Tier } from "@/lib/features";

const TIER_STYLES: Record<Tier, string> = {
  starter: "bg-paper text-ink",
  standard: "bg-accent text-paper",
  premium: "bg-gold text-ink",
};

/** Demo label showing which package includes a section. */
export function TierTag({ tier }: { tier: Tier }) {
  return (
    <span
      className={`inline-block border border-current px-2.5 py-0.5 text-sm font-semibold ${TIER_STYLES[tier]}`}
    >
      {TIER_LABELS[tier]}
    </span>
  );
}
