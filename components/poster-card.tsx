import type { ReactNode } from "react";
import type { Feature, SiteFeatures } from "@/lib/features";
import { SectionTag } from "./section-tag";

type Props = {
  id: string;
  title: string;
  feature: Feature;
  features: SiteFeatures;
  colours: string;
  icon?: ReactNode;
  children: ReactNode;
};

/** A section drawn as an outlined card on the yellow page, instead of a full-width band. */
export function PosterCard({ id, title, feature, features, colours, icon, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`flex flex-col items-start gap-4 border-2 border-ink p-5 sm:p-8 ${colours}`}
    >
      <SectionTag feature={feature} features={features} />
      <div className="flex items-center gap-4">
        {icon}
        <h2
          id={`${id}-title`}
          className="font-display text-ticket text-balance text-yellow uppercase"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
