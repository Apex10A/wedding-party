import type { Metadata } from "next";
import { getSite } from "@/lib/site";
import { themeToCssVars } from "@/lib/theme";
import { scriptFont, serifFont } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { coupleNames } = await getSite();
  return {
    title: { default: coupleNames, template: `%s | ${coupleNames}` },
    description: `You are invited to the wedding of ${coupleNames}.`,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSite();

  return (
    <html lang="en" className={`${scriptFont.variable} ${serifFont.variable} antialiased`}>
      <body style={themeToCssVars(site.theme)}>{children}</body>
    </html>
  );
}
