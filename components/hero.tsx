import { formatDate } from "@/lib/dates";
import { isFeatureEnabled } from "@/lib/features";
import type { Site, WeddingEvent } from "@/lib/site-schema";
import { AsoOkeShawl } from "./aso-oke";
import { Countdown } from "./countdown";
import { RsvpButton } from "./rsvp-button";
import { SectionTag } from "./section-tag";

export function Hero({ site, mainEvent }: { site: Site; mainEvent: WeddingEvent }) {
  return (
    <header className="flex min-h-svh flex-col bg-primary text-center text-paper">
      <AsoOkeShawl className="h-[24svh]" />
      <div className="flex grow flex-col items-center justify-evenly gap-5 px-gutter py-6">
        <SectionTag feature="hero" features={site.features} />
        <p lang="yo" className="text-2xl font-semibold">
          Ẹ kú àbọ̀
        </p>
        <h1 className="font-script text-7xl leading-[1.1] text-gold sm:text-8xl">
          {/* Non-breaking space keeps "& Tunde" together when the names wrap. */}
          {site.coupleNames.replace("& ", "& ")}
        </h1>
        <p className="max-w-md text-pretty">{site.hostLine}</p>
        <p className="text-xl font-bold">
          <time dateTime={mainEvent.startsAt}>{formatDate(mainEvent.startsAt)}</time>
        </p>
        <Countdown target={mainEvent.startsAt} />
        {isFeatureEnabled(site.features, "whatsappRsvp") && <RsvpButton site={site} />}
      </div>
    </header>
  );
}
