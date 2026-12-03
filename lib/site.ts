import demoSite from "@/data/sites/bisola-tunde.json";
import { siteSchema, type Site } from "./site-schema.ts";

/**
 * MOCK DATA SOURCE: reads a local JSON file. Step 5 replaces the body with a
 * Supabase query. It is async already so that callers won't have to change.
 */
export async function getSite(): Promise<Site> {
  const site = siteSchema.parse(demoSite);
  // Every section expects the events in order.
  return { ...site, events: site.events.toSorted((a, b) => a.sort - b.sort) };
}
