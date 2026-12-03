/**
 * Turns a site's JSON file into SQL for Supabase's SQL Editor.
 *   npm run site:sql data/sites/bisola-tunde.json
 * Safe to run again after editing the JSON: it updates the same site and keeps its RSVPs,
 * guests and song requests.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { siteSchema } from "../lib/site-schema.ts";

const file = process.argv[2];
if (!file) throw new Error("Usage: npm run site:sql data/sites/<slug>.json");

const site = siteSchema.parse(JSON.parse(readFileSync(file, "utf8")));
const json = JSON.stringify(site, null, 2);
if (json.includes("$site$")) throw new Error("The JSON may not contain $site$");

const sql = `-- Generated from ${file} by npm run site:sql. Edit the JSON, not this file.
do $run$
declare
  d jsonb := $site$${json}$site$;
  site uuid;
begin
  insert into public.sites
    (slug, couple_names, theme, features, rsvp_whatsapp, is_demo, published, content)
  values (
    d->>'slug', d->>'coupleNames', d->'theme', d->'features', d->>'rsvpWhatsapp',
    (d->>'isDemo')::boolean, true,
    d - array['slug', 'coupleNames', 'theme', 'features', 'rsvpWhatsapp', 'isDemo', 'events', 'asoEbiGroups']
  )
  -- "published" is left alone, so updating a hidden site doesn't put it back online.
  on conflict (slug) do update set
    couple_names = excluded.couple_names, theme = excluded.theme, features = excluded.features,
    rsvp_whatsapp = excluded.rsvp_whatsapp, is_demo = excluded.is_demo, content = excluded.content
  returning id into site;

  delete from public.events where site_id = site;
  insert into public.events
    (site_id, kind, title, local_title, starts_at, venue, city, map_url, dress_code, note, sort)
  select site, e->>'kind', e->>'title', e->'localTitle', (e->>'startsAt')::timestamptz, e->>'venue',
    e->>'city', e->>'mapUrl', e->>'dressCode', e->>'note', (e->>'sort')::int
  from jsonb_array_elements(d->'events') e;

  -- Guests point at their group, so a group keeps its row as long as its name is the same.
  delete from public.aso_ebi_groups where site_id = site
    and name not in (select g->>'name' from jsonb_array_elements(d->'asoEbiGroups') g);
  update public.aso_ebi_groups t set
    colour_name = g->>'colourName', stripe_1 = g->'stripes'->>0, stripe_2 = g->'stripes'->>1,
    fabric_note = g->>'fabricNote', photo = g->'photo', vendor_name = g->>'vendorName',
    vendor_whatsapp = g->>'vendorWhatsapp', sort = n
  from jsonb_array_elements(d->'asoEbiGroups') with ordinality x(g, n)
  where t.site_id = site and t.name = g->>'name';
  insert into public.aso_ebi_groups
    (site_id, name, colour_name, stripe_1, stripe_2, fabric_note, photo, vendor_name, vendor_whatsapp, sort)
  select site, g->>'name', g->>'colourName', g->'stripes'->>0, g->'stripes'->>1, g->>'fabricNote',
    g->'photo', g->>'vendorName', g->>'vendorWhatsapp', n
  from jsonb_array_elements(d->'asoEbiGroups') with ordinality x(g, n)
  where not exists (
    select 1 from public.aso_ebi_groups t where t.site_id = site and t.name = g->>'name'
  );
end
$run$;
`;

mkdirSync("supabase/sites", { recursive: true });
const output = `supabase/sites/${site.slug}.sql`;
writeFileSync(output, sql);
console.log(`Wrote ${output}. Paste it into Supabase's SQL Editor and run it.`);
