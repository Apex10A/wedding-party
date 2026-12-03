import assert from "node:assert/strict";
import { test } from "node:test";
import demoSite from "../data/sites/bisola-tunde.json" with { type: "json" };
import { formatDate, formatTime, timeLeft } from "./dates.ts";
import { siteSchema } from "./site-schema.ts";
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
  // Node versions disagree on the comma after the weekday, so allow both.
  assert.match(formatDate("2027-04-16T23:30:00Z"), /^Saturday,? 17 April 2027$/);
  assert.equal(formatTime("2027-04-17T09:00:00Z"), "10:00 am");
});

test("countdown splits the time left and ends at zero", () => {
  const target = Date.parse("2027-04-17T10:00:00+01:00");
  const before = (seconds: number) => timeLeft(target, target - seconds * 1000);
  assert.deepEqual(before(90_061), { days: 1, hours: 1, minutes: 1, seconds: 1 });
  assert.deepEqual(before(1), { days: 0, hours: 0, minutes: 0, seconds: 1 });
  assert.equal(before(0), null);
  assert.equal(before(-60), null);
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
  assert.match(message, /Group: Bride’s family\nColour: Wine\nFabric: 5 yards of lace/);
});

test("a Starter site needs no aso-ebi, gifts or playlist", () => {
  const { asoEbiGroups, gifts, playlist, ...starter } = demoSite;
  assert.ok(asoEbiGroups && gifts && playlist);
  assert.equal(siteSchema.safeParse(starter).success, true);
});

test("a mistyped account number or YouTube ID is rejected", () => {
  const gifts = { ...demoSite.gifts, accountNumber: "012345678" };
  assert.equal(siteSchema.safeParse({ ...demoSite, gifts }).success, false);
  const playlist = [{ ...demoSite.playlist[0], youtubeId: "https://youtu.be/x" }];
  assert.equal(siteSchema.safeParse({ ...demoSite, playlist }).success, false);
});
