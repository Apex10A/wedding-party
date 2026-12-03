import type { Gifts, Site } from "@/lib/site-schema";
import { CopyButton } from "./copy-button";
import { PosterCard } from "./poster-card";
import { SprayButton } from "./spray-button";

export function SprayCard({ site, gifts }: { site: Site; gifts: Gifts }) {
  return (
    <PosterCard
      id="gifts"
      title="Spray the couple"
      feature="gifts"
      features={site.features}
      colours="bg-green text-cream"
    >
      <SprayButton coupleNames={site.coupleNames} />

      <div className="mt-2 w-full border-t-2 border-dashed border-cream pt-5">
        <h3 className="font-display text-2xl text-yellow uppercase">Or the real thing</h3>
        <dl className="mt-2">
          <dt className="sr-only">Bank</dt>
          <dd>{gifts.bankName}</dd>
          <dt className="sr-only">Account number</dt>
          <dd className="font-display text-ticket tracking-wide select-all">
            {gifts.accountNumber}
          </dd>
          <dt className="sr-only">Account name</dt>
          <dd>{gifts.accountName}</dd>
        </dl>
      </div>
      <CopyButton value={gifts.accountNumber} label="Copy account number" />
      {site.isDemo && <p>Demo account. Don’t send money.</p>}
    </PosterCard>
  );
}
