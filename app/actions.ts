"use server";

import type { z } from "zod";
import { isFeatureEnabled, type Feature } from "@/lib/features";
import { orderSchema, rsvpSchema, songSchema } from "@/lib/forms";
import { getSite } from "@/lib/site";
import { insertRow, type GuestTable } from "@/lib/supabase";

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "sent"; message: string; celebrate: boolean };

type SavedSite = Awaited<ReturnType<typeof getSite>>;

type SaveOptions<Row extends object> = {
  table: GuestTable;
  feature: Feature;
  schema: z.ZodType<Row>;
  /** Columns that must come from our own data, never from the form. */
  addFromSite?: (site: SavedSite, row: Row) => object;
  thanks: (row: Row) => string;
  celebrate?: (row: Row) => boolean;
};

/** Checks a form, then saves it. These run on our server but anyone can call them. */
async function save<Row extends object>(form: FormData, options: SaveOptions<Row>): Promise<FormState> {
  const result = options.schema.safeParse(Object.fromEntries(form));
  if (!result.success) return { status: "error", message: result.error.issues[0].message };

  const row = result.data;
  const sent: FormState = {
    status: "sent",
    message: options.thanks(row),
    celebrate: options.celebrate?.(row) ?? true,
  };
  // People never see this field, so only a spam robot fills it. Let it think it worked.
  if (form.get("website")) return sent;

  try {
    // The site comes from here, not the form, so nobody can post to another couple.
    const site = await getSite();
    if (!isFeatureEnabled(site.features, options.feature)) throw new Error(`${options.feature} is off`);
    await insertRow(options.table, { ...row, ...options.addFromSite?.(site, row), site_id: site.id });
    return sent;
  } catch (error) {
    console.error(error);
    return { status: "error", message: "That didn’t go through. Please try again." };
  }
}

export async function sendRsvp(_previous: FormState, form: FormData): Promise<FormState> {
  return save(form, {
    table: "rsvps",
    feature: "rsvpDashboard",
    schema: rsvpSchema,
    thanks: (row) => (row.attending ? `See you there, ${row.name}!` : `We’ll miss you, ${row.name}.`),
    celebrate: (row) => row.attending,
  });
}

export async function requestSong(_previous: FormState, form: FormData): Promise<FormState> {
  return save(form, {
    table: "song_requests",
    feature: "music",
    schema: songSchema,
    thanks: (row) => `“${row.song}” is on the list.`,
  });
}

export async function orderAsoEbi(_previous: FormState, form: FormData): Promise<FormState> {
  return save(form, {
    table: "aso_ebi_orders",
    feature: "asoEbi",
    schema: orderSchema,
    // The form only says which group. Colour and price are looked up here, so nobody can
    // send an order with their own price in it.
    addFromSite: (site, row) => {
      const group = site.asoEbiGroups.find(({ name }) => name === row.group_name);
      if (!group) throw new Error(`No aso-ebi group called ${row.group_name}`);
      return { details: `${group.colourName}: ${group.fabricNote}` };
    },
    thanks: (row) => `Order’s in, ${row.name}!`,
  });
}
