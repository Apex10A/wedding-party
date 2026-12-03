import { cacheLife } from "next/cache";
import { z } from "zod";
import { siteSchema } from "./site-schema.ts";
import { callFunction } from "./supabase.ts";

/** This deployment shows one couple. */
const SLUG = "bisola-tunde";

const savedSiteSchema = siteSchema.extend({ id: z.uuid() });

/**
 * Loads the site from Supabase. Guests get a saved copy of the page, refreshed at most
 * every five minutes, so an edit in the database shows up soon after and a busy day
 * doesn't mean a database call per guest. The old copy stays up if a refresh fails.
 */
export async function getSite() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 365 });

  const site = await callFunction("get_site", { site_slug: SLUG });
  if (site === null) {
    throw new Error(`No published site "${SLUG}" in Supabase. See "Add or update a site" in README.md.`);
  }
  return savedSiteSchema.parse(site);
}
