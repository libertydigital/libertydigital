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
import { readFileSync } from "node:fs";
const bar = readFileSync("src/components/layout/holiday-announcement-bar.tsx", "utf8");
const layout = readFileSync("src/app/(site)/layout.tsx", "utf8");

test("bar renders above the header and is copy-driven by season", () => {
  assert.match(layout, /<HolidayAnnouncementBar/);
  assert.ok(layout.indexOf("<HolidayAnnouncementBar") < layout.indexOf("<Header"));
  assert.match(bar, /Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome\./);
  assert.match(bar, /Happy New Year from all of us at Liberty Digital, Rome\./);
});

test("bar uses palette colors and no animation", () => {
  assert.match(bar, /bg-\[#0e3527\]/);
  assert.match(bar, /text-\[#ead7a4\]/);
  assert.doesNotMatch(bar, /animate-|@keyframes|transition/);
});
