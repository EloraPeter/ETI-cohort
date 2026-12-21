import test from "node:test";
import assert from "node:assert/strict";
import { listingFields } from "../lib/cohorts/listingFields.ts";

test("accepts public listing fields and trims copy", () => {
  const result = listingFields.parse({
    listing_status: "soon", listing_program: " AI ", listing_description: " January classes ",
    delivery_format: "Online", listing_date_tba: true, listing_application_url: "https://example.com/form",
  });
  assert.equal(result.listing_program, "AI");
  assert.equal(result.listing_description, "January classes");
  assert.equal(result.listing_date_tba, true);
});

test("rejects unsupported listing settings", () => {
  assert.equal(listingFields.safeParse({ listing_status: "published" }).success, false);
  assert.equal(listingFields.safeParse({ delivery_format: "Unknown" }).success, false);
  assert.equal(listingFields.safeParse({ listing_application_url: "http://example.com" }).success, false);
});
