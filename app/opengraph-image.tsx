import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { formatDateLine } from "@/lib/dates";
import { ogFonts } from "@/lib/og-fonts";
import { ogText } from "@/lib/og-text";
import { getSite } from "@/lib/site";

export const alt = "Wedding invitation with the couple's names and dates";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The party-flyer rays, drawn as triangles because the generator has no conic gradients. */
function raysImage(colour: string): string {
  const point = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(600 + 900 * Math.cos(angle)).toFixed(1)},${(315 + 900 * Math.sin(angle)).toFixed(1)}`;
  };
  const rays = Array.from(
    { length: 18 },
    (_, i) => `<path d="M600,315L${point(i * 20)}L${point(i * 20 + 10)}z"/>`,
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="${colour}">${rays}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/**
 * The picture WhatsApp shows with the link. WhatsApp sometimes crops it to a small
 * square, so the names and dates sit in the middle 630px. The finished picture is cached,
 * because WhatsApp gives up on slow ones.
 */
async function drawShareImage() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 365 });

  const { coupleNames, events, theme } = await getSite();
  const names = coupleNames.split(" & ");
  const length = Math.max(...names.map((n) => n.normalize("NFD").replace(/\p{M}/gu, "").length));
  const hasMarks = /\p{M}/u.test(coupleNames.normalize("NFD"));
  const name = {
    fontSize: Math.min(hasMarks ? 140 : 190, 1120 / length),
    lineHeight: hasMarks ? 1.35 : 1.02,
  };

  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.yellow,
        color: theme.ink,
        fontFamily: "Anton",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- not a web page */}
      <img src={raysImage(theme.tomato)} width={1200} height={630} style={{ position: "absolute" }} />
      <div
        style={{
          width: 620,
          height: 560,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.yellow,
          border: `6px solid ${theme.ink}`,
          boxShadow: `16px 16px 0 ${theme.ink}`,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "6px 20px 10px",
            marginBottom: 10,
            fontSize: 30,
            letterSpacing: 3,
            backgroundColor: theme.green,
            color: theme.cream,
            transform: "rotate(-3deg)",
          }}
        >
          WE’RE GETTING MARRIED!
        </div>
        <div style={name}>{ogText(names[0])}</div>
        <div
          style={{
            fontFamily: "Crimson Pro",
            fontStyle: "italic",
            fontSize: 84,
            lineHeight: 0.7,
            color: theme.tomato,
          }}
        >
          &amp;
        </div>
        <div style={name}>{ogText(names[1])}</div>
        <div style={{ fontSize: 42, letterSpacing: 1 }}>
          {formatDateLine(events.map((event) => event.startsAt)).toUpperCase()}
        </div>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  );
  return image.arrayBuffer();
}

export default async function Image() {
  return new Response(await drawShareImage(), { headers: { "Content-Type": contentType } });
}
