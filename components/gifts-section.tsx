import type { Gifts, Site } from "@/lib/site-schema";
import { BookletSection } from "./booklet-section";
import { CopyButton } from "./copy-button";
import { SprayStage } from "./spray-stage";

export function GiftsSection({ site, gifts }: { site: Site; gifts: Gifts }) {
  return (
    <BookletSection
      id="gifts"
      title="Spray and bless us"
      feature="gifts"
      features={site.features}
      band="ivory"
      colours="bg-green text-cream"
    >
      <SprayStage coupleNames={site.coupleNames} />

      <h3 className="mt-8 text-2xl font-bold">Send a gift</h3>
      <p className="max-w-md text-lg text-pretty">{gifts.message}</p>
      <dl className="text-lg">
        <dt className="sr-only">Bank</dt>
        <dd>{gifts.bankName}</dd>
        <dt className="sr-only">Account number</dt>
        <dd className="text-4xl font-display uppercase tracking-wide select-all">{gifts.accountNumber}</dd>
        <dt className="sr-only">Account name</dt>
        <dd>{gifts.accountName}</dd>
      </dl>
      <CopyButton value={gifts.accountNumber} label="Copy account number" />
      {site.isDemo && <p>Demo: this is not a real account. Please don’t send money.</p>}
    </BookletSection>
  );
}
