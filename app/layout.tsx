import type { Metadata, Viewport } from "next";
import { formatDateLine } from "@/lib/dates";
import { getSite } from "@/lib/site";
import { themeToCssVars } from "@/lib/theme";
import { accentFont, bodyFont, displayFont } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { coupleNames, events, tagline, isDemo } = await getSite();
  const title = `${coupleNames} are getting married!`;
  const cities = [...new Set(events.map((event) => event.city))].join(" and ");
  const description = `${formatDateLine(events.map((event) => event.startsAt))}, ${cities}. ${tagline}`;

  return {
    title: { default: title, template: `%s | ${coupleNames}` },
    description,
    // The share picture comes from opengraph-image.tsx.
    openGraph: { type: "website", title, description },
    // Real invitations hold addresses and bank details, so they stay out of search engines.
    robots: { index: isDemo },
    // Otherwise iPhones turn the account number into a phone link.
    formatDetection: { telephone: false },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { theme } = await getSite();
  return { themeColor: theme.ink };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSite();

  return (
    <html lang="en" className={`${displayFont.variable} ${accentFont.variable} ${bodyFont.variable} antialiased`}>
      <body style={themeToCssVars(site.theme)}>{children}</body>
    </html>
  );
}
