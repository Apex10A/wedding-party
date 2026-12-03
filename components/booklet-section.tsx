import type { ReactNode } from "react";
import type { Feature, SiteFeatures } from "@/lib/features";
import { AsoOkeBand, type ClothVariant } from "./aso-oke";
import { SectionTag } from "./section-tag";

type Props = {
  id: string;
  title: string;
  feature: Feature;
  features: SiteFeatures;
  band: ClothVariant;
  colours: string;
  children: ReactNode;
};

/** Shared frame for the booklet's sections: woven band, tier tag, heading. */
export function BookletSection({ id, title, feature, features, band, colours, children }: Props) {
  return (
    <section aria-labelledby={id} className={colours}>
      <AsoOkeBand variant={band} />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-gutter py-section text-center">
        <SectionTag feature={feature} features={features} />
        <h2 id={id} className="text-4xl leading-tight font-display uppercase text-balance sm:text-5xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
