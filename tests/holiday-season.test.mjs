import test from "node:test";
import assert from "node:assert/strict";
import { getHolidaySeason } from "../src/lib/holiday.ts";

test("null before the season", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-19T23:59:59+01:00")), null);
  assert.equal(getHolidaySeason(new Date("2026-06-15T12:00:00Z")), null);
});

test("christmas from Dec 20 00:00 Rome/Lagos", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-20T00:00:00+01:00")), "christmas");
  assert.equal(getHolidaySeason(new Date("2026-12-25T11:00:00Z")), "christmas");
});

test("switches to new-year at 2027-01-01T00:00:00+01:00", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-31T23:59:59+01:00")), "christmas");
  assert.equal(getHolidaySeason(new Date("2027-01-01T00:00:00+01:00")), "new-year");
});

test("new-year through end of Jan 6, null after", () => {
  assert.equal(getHolidaySeason(new Date("2027-01-06T23:59:59+01:00")), "new-year");
  assert.equal(getHolidaySeason(new Date("2027-01-07T00:00:00+01:00")), null);
});