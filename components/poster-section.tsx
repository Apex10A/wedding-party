import type { ReactNode } from "react";
import type { Feature, SiteFeatures } from "@/lib/features";
import { SectionTag } from "./section-tag";

type Props = {
  id: string;
  title: string;
  feature: Feature;
  features: SiteFeatures;
  colours: string;
  children: ReactNode;
};

/** One full-width colour band with a poster title and, on the demo, its package tag. */
export function PosterSection({ id, title, feature, features, colours, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`lazy-section ${colours}`}>
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-gutter py-section">
        <div className="flex w-full items-start justify-between gap-4">
          <h2 id={`${id}-title`} className="font-display text-title text-balance uppercase">
            {title}
          </h2>
          <div className="mt-2 shrink-0">
            <SectionTag feature={feature} features={features} />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
