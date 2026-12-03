import assert from "node:assert/strict";
import { test } from "node:test";
import { rsvpSchema, songSchema } from "./forms.ts";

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
