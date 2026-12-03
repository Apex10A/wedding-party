import assert from "node:assert/strict";
import { test } from "node:test";
import demoSite from "../data/sites/bisola-tunde.json" with { type: "json" };
import { FEATURES, isFeatureEnabled, type Tier } from "./features.ts";
import { siteSchema } from "./site-schema.ts";

const enabledFor = (tier: Tier) =>
  FEATURES.filter((feature) => isFeatureEnabled({ tier, overrides: {} }, feature));

const STARTER = ["hero", "events", "dressCode", "whatsappRsvp"];
const STANDARD = [...STARTER, "asoEbi", "gifts", "gallery", "music", "rsvpDashboard"];

test("each package includes exactly what the brief promises", () => {
  assert.deepEqual(enabledFor("starter"), STARTER);
  assert.deepEqual(enabledFor("standard"), STANDARD);
  assert.deepEqual(enabledFor("premium"), FEATURES);
});

test("an override can add a feature from a higher package", () => {
  const features = { tier: "starter", overrides: { livestream: true } } as const;
  assert.equal(isFeatureEnabled(features, "livestream"), true);
  assert.equal(isFeatureEnabled(features, "gallery"), false);
});

test("an override can switch off a feature the package includes", () => {
  const features = { tier: "premium", overrides: { gallery: false } } as const;
  assert.equal(isFeatureEnabled(features, "gallery"), false);
});

test("the demo site config is valid", () => {
  assert.equal(siteSchema.safeParse(demoSite).success, true);
});

test("a misspelt feature, unknown tier or unsafe colour is rejected", () => {
  const withFeatures = (features: object) =>
    siteSchema.safeParse({ ...demoSite, features }).success;
  assert.equal(withFeatures({ tier: "standard" }), true);
  assert.equal(withFeatures({ tier: "standard", overrides: { galery: true } }), false);
  assert.equal(withFeatures({ tier: "gold" }), false);

  const theme = { ...demoSite.theme, yellow: "red; background: url(//x)" };
  assert.equal(siteSchema.safeParse({ ...demoSite, theme }).success, false);
});
