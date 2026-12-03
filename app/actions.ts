"use server";

import type { z } from "zod";
import { isFeatureEnabled, type Feature } from "@/lib/features";
import { rsvpSchema, songSchema } from "@/lib/forms";
import { getSite } from "@/lib/site";
import { insertRow } from "@/lib/supabase";

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "sent"; message: string };

/** Checks a form, then saves it. These run on our server but anyone can call them. */
async function save<Row extends object>(
  table: "rsvps" | "song_requests",
  feature: Feature,
  schema: z.ZodType<Row>,
  form: FormData,
  thanks: (row: Row) => string,
): Promise<FormState> {
  const result = schema.safeParse(Object.fromEntries(form));
  if (!result.success) return { status: "error", message: result.error.issues[0].message };

  const sent: FormState = { status: "sent", message: thanks(result.data) };
  // People never see this field, so only a spam robot fills it. Let it think it worked.
  if (form.get("website")) return sent;

  try {
    // The site comes from here, not the form, so nobody can post to another couple.
    const site = await getSite();
    if (!isFeatureEnabled(site.features, feature)) throw new Error(`${feature} is off`);
    await insertRow(table, { ...result.data, site_id: site.id });
    return sent;
  } catch (error) {
    console.error(error);
    return { status: "error", message: "That didn’t go through. Please try again." };
  }
}

export async function sendRsvp(_previous: FormState, form: FormData): Promise<FormState> {
  return save("rsvps", "rsvpDashboard", rsvpSchema, form, (row) =>
    row.attending ? `See you there, ${row.name}!` : `We’ll miss you, ${row.name}.`,
  );
}

export async function requestSong(_previous: FormState, form: FormData): Promise<FormState> {
  return save("song_requests", "music", songSchema, form, (row) => `“${row.song}” is on the list.`);
}
