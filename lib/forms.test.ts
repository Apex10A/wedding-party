import assert from "node:assert/strict";
import { test } from "node:test";
import { orderSchema, rsvpSchema, songSchema } from "./forms.ts";

test("a yes becomes a database row with the name and party size", () => {
  const form = { name: "  Ọlájídé ", attending: "yes", partySize: "3", message: " " };
  assert.deepEqual(rsvpSchema.parse(form), {
    name: "Ọlájídé",
    attending: true,
    party_size: 3,
    message: null,
  });
});

test("a no counts nobody, whatever the hidden party size says", () => {
  const row = rsvpSchema.parse({ name: "Ngozi", attending: "no", partySize: "4" });
  assert.equal(row.party_size, 0);
  assert.equal(row.attending, false);
});

test("a blank name, no answer or an essay is refused with a message for the guest", () => {
  const firstError = (form: object) => rsvpSchema.safeParse(form).error?.issues[0].message;
  assert.equal(firstError({ name: "  ", attending: "yes" }), "Please add your name.");
  assert.equal(firstError({ name: "Simi" }), "Are you coming? Pick one.");
  const essay = { name: "Simi", attending: "no", message: "x".repeat(501) };
  assert.match(firstError(essay) ?? "", /under 500/);
});

test("a tampered party size falls back to one person", () => {
  for (const partySize of ["500", "-2", "2.5", "abc"]) {
    assert.equal(rsvpSchema.parse({ name: "Simi", attending: "yes", partySize }).party_size, 1);
  }
});

test("a song request needs a song", () => {
  assert.equal(songSchema.parse({ song: " Joromi, Simi " }).song, "Joromi, Simi");
  assert.equal(songSchema.safeParse({ song: "   " }).success, false);
  assert.equal(songSchema.safeParse({ song: "x".repeat(121) }).success, false);
});

test("an order accepts phone numbers however people type them", () => {
  const phone = (typed: string) =>
    orderSchema.safeParse({ group: "Bride’s family", name: "Simi", phone: typed, quantity: "2" }).data
      ?.phone;
  assert.equal(phone("0803 123 4567"), "2348031234567");
  assert.equal(phone("+234 803-123-4567"), "2348031234567");
  assert.equal(phone("+44 (7700) 900123"), "447700900123");
  assert.equal(phone("0044 7700 900123"), "447700900123");
  assert.equal(phone("12345"), undefined);
  assert.equal(phone("07700 90012"), undefined);
  assert.equal(phone("call me"), undefined);
});
