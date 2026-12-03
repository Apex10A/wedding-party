import type { Metadata } from "next";
import { TierTag } from "@/components/tier-tag";
import { FEATURE_TIERS, FEATURES, isFeatureEnabled } from "@/lib/features";
import { getSite } from "@/lib/site";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false },
};

const FONT_TEST = "Ọlájídé Ṣadé ẹ̀ṣọ́ ọ̀rẹ́ Chineke gozie unu ụ ọ ṅ";

const FONT_SAMPLES = [
  { name: "Display: Anton", className: "font-display text-title leading-marks" },
  { name: "Display: Anton, uppercase", className: "font-display text-title leading-marks uppercase" },
  { name: "Accent: Crimson Pro italic", className: "font-accent text-3xl italic" },
  { name: "Body: Plus Jakarta Sans", className: "text-body" },
  { name: "Body: Plus Jakarta Sans, bold", className: "text-body font-bold" },
];

/** Every text and background pairing the design allows at any size (4.5:1 or better). */
const TEXT_PAIRINGS = [
  { name: "Ink on yellow", className: "bg-yellow text-ink" },
  { name: "Ink on cream", className: "bg-cream text-ink" },
  { name: "Tomato on cream", className: "bg-cream text-tomato" },
  { name: "Yellow on ink", className: "bg-ink text-yellow" },
  { name: "Cream on ink", className: "bg-ink text-cream" },
  { name: "Yellow on green", className: "bg-green text-yellow" },
  { name: "Cream on green", className: "bg-green text-cream" },
  { name: "Cream on tomato", className: "bg-tomato text-cream" },
];

/** Internal page for checking fonts, colours and package flags. */
export default async function StyleGuide() {
  const site = await getSite();

  return (
    <main>
      <section className="mx-auto max-w-2xl px-gutter py-section">
        <h1 className="font-display text-names uppercase">Style guide</h1>
        <h2 className="mt-10 font-display text-title uppercase">Font test</h2>
        <p className="mt-2">Every dot below and tone mark should sit on its own letter.</p>
        {FONT_SAMPLES.map((sample) => (
          <div key={sample.name} className="mt-8">
            <h3 className="text-label font-bold uppercase">{sample.name}</h3>
            <p className={sample.className}>{FONT_TEST}</p>
          </div>
        ))}
      </section>

      <section className="bg-cream px-gutter py-section">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-title uppercase">Colours</h2>
          <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {Object.entries(site.theme).map(([name, hex]) => (
              <li key={name}>
                <div className="h-16 border-2 border-ink" style={{ backgroundColor: hex }} />
                {name} {hex}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-title uppercase">Text pairings</h2>
          <p className="mt-2">Small text may only use these.</p>
          <ul className="mt-4 grid grid-cols-2 gap-4">
            {TEXT_PAIRINGS.map((pairing) => (
              <li key={pairing.name} className={`border-2 border-ink p-4 ${pairing.className}`}>
                <span className="block font-display text-2xl uppercase">Owambe</span>
                {pairing.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-gutter py-section">
        <h2 className="font-display text-title uppercase">Package flags</h2>
        <p className="mt-2">
          These are switches only. A feature marked on is not necessarily built yet.
        </p>
        <ul className="mt-4 divide-y divide-ink/20">
          {FEATURES.map((feature) => (
            <li key={feature} className="flex items-center justify-between gap-4 py-2">
              <span>
                {feature}: {isFeatureEnabled(site.features, feature) ? "on" : "off"}
              </span>
              {site.features.showTierTags && <TierTag tier={FEATURE_TIERS[feature]} />}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
