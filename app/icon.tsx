import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";
import { getSite } from "@/lib/site";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

/** Browser tab icon: the couple's initials. */
async function drawIcon() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 365 });

  const { coupleNames, theme } = await getSite();
  const initials = coupleNames.split(" & ").map((name) => [...name.normalize("NFC")][0]);

  const image = new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 48,
        backgroundColor: theme.tomato,
        color: theme.cream,
        fontFamily: "Anton",
        fontSize: 52,
      }}
    >
      {initials.join("")}
    </div>,
    { ...size, fonts: await ogFonts() },
  );
  return image.arrayBuffer();
}

export default async function Image() {
  return new Response(await drawIcon(), { headers: { "Content-Type": contentType } });
}
