import Image from "next/image";
import { formatDate } from "@/lib/dates";
import type { Site } from "@/lib/site-schema";
import { AsoOkeCurtain, AsoOkePelmet } from "./aso-oke";
import { SectionTag } from "./section-tag";

/** Same flower file in each corner, flipped, so guests download it once. */
function Flowers({ className }: { className: string }) {
  return (
    <Image
      src="/art/flowers.svg"
      alt=""
      width={400}
      height={420}
      loading="eager"
      className={`pointer-events-none absolute ${className}`}
    />
  );
}

/**
 * The couple on a decorated stage, behind a curtain that guests open.
 *
 * The curtain is a checkbox and CSS, not React state, so it works before the
 * JavaScript arrives (slow networks) and even if it never does.
 */
export function Stage({ site, date }: { site: Site; date: string }) {
  return (
    <div className="group/stage stage-backdrop relative flex h-svh min-h-[640px] flex-col items-center overflow-hidden">
      <div className="fairy-lights absolute inset-0" />
      <Flowers className="top-16 left-[5%] w-[42%] max-w-sm" />
      <Flowers className="top-16 right-[5%] w-[42%] max-w-sm -scale-x-100" />

      <div className="relative flex flex-col items-center px-gutter pt-[18svh] sm:pt-28">
        <h1 className="font-display uppercase text-6xl leading-[1.05] text-yellow text-shadow-lg sm:text-8xl">
          {/* Non-breaking space keeps "& Tunde" together when the names wrap. */}
          {site.coupleNames.replace("& ", "&\u00a0")}
        </h1>
        <p className="mt-3 text-lg font-bold text-shadow-md sm:text-xl">
          <time dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>

      <div className="relative mt-3 min-h-0 w-full grow">
        <div className="absolute inset-x-0 bottom-0 h-20 border-t-4 border-yellow bg-ink" />
        <Image
          src={site.heroArt.src}
          alt={site.heroArt.alt}
          width={site.heroArt.width}
          height={site.heroArt.height}
          preload
          className="relative mx-auto h-full w-auto object-contain object-bottom pb-11"
        />
      </div>
      <Flowers className="bottom-0 left-[5%] w-[26%] max-w-64 -scale-y-100" />
      <Flowers className="right-[5%] bottom-0 w-[26%] max-w-64 -scale-100" />

      <AsoOkeCurtain side="left" />
      <AsoOkeCurtain side="right" />
      <AsoOkePelmet />

      <input id="curtain" type="checkbox" className="peer sr-only" aria-label="Open the curtain" />
      <label
        htmlFor="curtain"
        className="absolute inset-0 grid cursor-pointer place-items-center px-gutter transition-opacity duration-500 peer-checked:pointer-events-none peer-checked:opacity-0 motion-reduce:transition-none peer-focus-visible:[&_b]:outline-3 peer-focus-visible:[&_b]:outline-offset-4"
      >
        <span className="flex flex-col items-center gap-5 border-4 border-double border-yellow bg-ink px-8 py-10 shadow-2xl">
          <span lang="yo" className="font-display uppercase text-5xl text-yellow">
            Ẹ kú àbọ̀
          </span>
          <span className="text-xl">You are invited to an owambe</span>
          <b className="bg-yellow px-8 py-3.5 text-lg text-ink">Tap to open</b>
        </span>
      </label>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
        <SectionTag feature="hero" features={site.features} />
      </div>
    </div>
  );
}
