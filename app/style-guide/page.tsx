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
  { name: "Names: Charm 700", className: "font-script text-4xl leading-snug text-gold" },
  { name: "Headings: Vollkorn 800", className: "text-3xl font-extrabold" },
  { name: "Body: Vollkorn 400", className: "text-lg" },
];

/** Internal page for checking fonts, colours and package flags. */
export default async function StyleGuide() {
  const site = await getSite();

  return (
    <main>
      <section className="bg-primary px-gutter py-section text-paper">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold">Style guide</h1>
          <h2 className="mt-10 text-2xl font-bold">Font test</h2>
          <p className="mt-2">Every dot below and tone mark should sit on its own letter.</p>
          {FONT_SAMPLES.map((sample) => (
            <div key={sample.name} className="mt-8">
              <h3>{sample.name}</h3>
              <p className={sample.className}>{FONT_TEST}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-gutter py-section">
        <h2 className="text-2xl font-bold">Colours</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {Object.entries(site.theme).map(([name, hex]) => (
            <li key={name}>
              <div className="h-16 border border-ink" style={{ backgroundColor: hex }} />
              {name} {hex}
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-2xl font-bold">Package flags</h2>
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
