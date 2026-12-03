import assert from "node:assert/strict";
import { test } from "node:test";
import demoSite from "../data/sites/bisola-tunde.json" with { type: "json" };
import { countdown, formatDateLine, formatDay, formatTime, lagosDay } from "./dates.ts";
import { siteSchema } from "./site-schema.ts";
import { ogText } from "./og-text.ts";
import { playlistUri } from "./spotify.ts";
import { asoEbiMessage, rsvpMessage, whatsappLink } from "./whatsapp.ts";

test("WhatsApp link carries the whole message, including & and line breaks", () => {
  const message = rsvpMessage("Bisola & Tunde");
  const url = new URL(whatsappLink("2348012345678", message));
  assert.equal(url.pathname, "/2348012345678");
  assert.equal(url.searchParams.get("text"), message);
});

test("WhatsApp link without a number opens the contact picker", () => {
  assert.equal(new URL(whatsappLink(null, "Hi")).pathname, "/");
});

test("dates are shown in Nigerian time, whatever offset they are stored in", () => {
  assert.equal(formatDay("2027-02-12T23:30:00Z"), "Sat 13 Feb");
  assert.equal(formatTime("2027-02-13T11:00:00Z"), "12:00 pm");
});

test("the poster date line groups days that share a month", () => {
  const line = (...days: string[]) => formatDateLine(days.map((day) => `${day}T12:00:00+01:00`));
  assert.equal(line("2027-02-11", "2027-02-12", "2027-02-13"), "11 · 12 · 13 Feb 2027");
  assert.equal(line("2027-02-13", "2027-02-13"), "13 Feb 2027");
  assert.equal(line("2027-02-13", "2027-04-10"), "13 Feb · 10 Apr 2027");
  assert.equal(line("2026-12-30", "2027-01-02"), "30 Dec 2026 · 2 Jan 2027");
});

test("countdown counts Nigerian calendar days, then says the party is on, then over", () => {
  const at = (now: string) =>
    countdown("2027-02-11T16:00:00+01:00", "2027-02-13T12:00:00+01:00", lagosDay(Date.parse(now)));
  assert.deepEqual(at("2026-12-03T12:00:00+01:00"), { big: "70", small: "days to go" });
  assert.deepEqual(at("2027-02-10T23:59:00+01:00"), { big: "1", small: "day to go" });
  // Midnight in Lagos is still the day before in UTC.
  assert.deepEqual(at("2027-02-11T00:00:00+01:00"), { big: "Now", small: "party time" });
  assert.deepEqual(at("2027-02-13T23:59:00+01:00"), { big: "Now", small: "party time" });
  assert.deepEqual(at("2027-02-14T00:00:00+01:00"), { big: "Just", small: "married" });
});

test("couple names must be two names, because the hero stacks them", () => {
  const valid = (coupleNames: string) => siteSchema.safeParse({ ...demoSite, coupleNames }).success;
  assert.equal(valid("Ṣadé & Ọlájídé"), true);
  assert.equal(valid("Bisola and Tunde"), false);
});

test("unsafe map links and local-format phone numbers are rejected", () => {
  const [event] = demoSite.events;
  const unsafe = [{ ...event, mapUrl: "javascript:alert(1)" }];
  assert.equal(siteSchema.safeParse({ ...demoSite, events: unsafe }).success, false);
  const local = { ...demoSite, rsvpWhatsapp: "08012345678" };
  assert.equal(siteSchema.safeParse(local).success, false);
});

test("aso-ebi order names the group, colour and fabric", () => {
  const message = asoEbiMessage("Bisola & Tunde", demoSite.asoEbiGroups[0]);
  assert.match(message, /Group: Bride’s family\nColour: Tomato & gold\nFabric: 5 yards of lace/);
});

test("a Starter site needs no aso-ebi, gifts, playlist, film or oriki", () => {
  const { asoEbiGroups, gifts, playlistUrl, film, oriki, ...starter } = demoSite;
  assert.ok(asoEbiGroups && gifts && playlistUrl && film && oriki);
  assert.equal(siteSchema.safeParse(starter).success, true);
});

test("a mistyped account number is rejected", () => {
  const gifts = { ...demoSite.gifts, accountNumber: "012345678" };
  assert.equal(siteSchema.safeParse({ ...demoSite, gifts }).success, false);
});

test("a Spotify share link becomes a playlist URI, and other links are rejected", () => {
  const id = "5E4CfEqtlo8E73fN3x1wIm";
  const link = `https://open.spotify.com/playlist/${id}`;
  assert.equal(playlistUri(link), `spotify:playlist:${id}`);
  assert.equal(playlistUri(`${link}?si=abc123`), `spotify:playlist:${id}`);

  const valid = (playlistUrl: string) => siteSchema.safeParse({ ...demoSite, playlistUrl }).success;
  assert.equal(valid(`${link}?si=abc123`), true);
  assert.equal(valid(`https://open.spotify.com/track/${id}`), false);
  assert.equal(valid(`https://open.spotify.com.evil.com/playlist/${id}`), false);
});

test("share image text swaps in ready-made letters, however the name was typed", () => {
  // Ẹ̀ is the first ready-made letter and Ọ́ the fourth. Ú and Ṣ exist in Unicode.
  assert.equal(ogText("ẹ̀ọ́".normalize("NFD")), "");
  assert.equal(ogText("ọ́"), "");
  assert.equal(ogText("Olúṣẹ"), "OLÚṢẸ");
});
