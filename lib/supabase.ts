/**
 * Talks to Supabase's REST API from our server, as an ordinary guest. Two small requests
 * don't need the Supabase library, and guests' phones download nothing extra.
 *
 * The publishable key is not a secret: the rules in supabase/migrations decide what it
 * can do. Never use the secret or service_role key here, because it skips those rules.
 */
async function post(path: string, body: object): Promise<Response> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local, and in Vercel's project settings.",
    );
  }

  const response = await fetch(new URL(`/rest/v1/${path}`, url), {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      // Guests may add rows but not read them, so don't ask for the new row back.
      ...(!path.startsWith("rpc/") && { Prefer: "return=minimal" }),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`Supabase ${path} failed: ${response.status} ${await response.text()}`);
  }
  return response;
}

/** Calls a database function and returns its JSON. */
export async function callFunction(name: string, args: object): Promise<unknown> {
  return (await post(`rpc/${name}`, args)).json();
}

/** Tables guests may add to. */
export type GuestTable = "rsvps" | "song_requests" | "aso_ebi_orders";

export async function insertRow(table: GuestTable, row: object): Promise<void> {
  await post(table, row);
}
