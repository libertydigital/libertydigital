import test from "node:test";
import assert from "node:assert/strict";
import { getHolidaySeason, getNextHolidayBoundary } from "../src/lib/holiday.ts";

test("null before the season", () => {
  assert.equal(getHolidaySeason(new Date("2026-12-19T23:59:59+01:00")), null);
  assert.equal(getHolidaySeason(new Date("2026-06-15T12:00:00Z")), null);
  assert.equal(getHolidaySeason(new Date("invalid")), null);
});

test("next boundary points at the upcoming season instant", () => {
  assert.equal(
    getNextHolidayBoundary(new Date("2026-06-15T12:00:00Z")),
    Date.parse("2026-12-20T00:00:00+01:00"),
  );
  assert.equal(
    getNextHolidayBoundary(new Date("2026-12-25T11:00:00Z")),
    Date.parse("2027-01-01T00:00:00+01:00"),
  );
  assert.equal(
    getNextHolidayBoundary(new Date("2027-01-03T12:00:00Z")),
    Date.parse("2027-01-07T00:00:00+01:00"),
  );
  assert.equal(getNextHolidayBoundary(new Date("2027-02-01T00:00:00Z")), null);
  assert.equal(getNextHolidayBoundary(new Date("invalid")), null);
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

const popups = readFileSync("src/components/sections/hero-festive-popups.tsx", "utf8");
const hero = readFileSync("src/components/sections/premium-hero.tsx", "utf8");
const styles = readFileSync("src/app/globals.css", "utf8");

test("hero mounts the popups overlay behind content, click-through and a11y-safe", () => {
  assert.match(hero, /<HeroFestivePopups/);
  assert.match(popups, /pointer-events-none/);
  assert.match(popups, /aria-hidden="true"/);
  assert.match(popups, /z-10/);
});

test("pop-ups respect reduced motion and pause when the tab is hidden", () => {
  assert.match(popups, /prefers-reduced-motion/);
  assert.match(popups, /visibilitychange/);
  assert.match(styles, /@keyframes holiday-festive-in/);
  assert.match(styles, /@keyframes holiday-festive-out/);
  assert.match(styles, /@keyframes holiday-firework-dot/);
});

test("resume clears timers before restarting and the chain only mounts when visible", () => {
  assert.match(popups, /clearTimers\(\);\s*\n\s*runCycle\(\);/);
  assert.match(popups, /visibilityState === "visible"\) runCycle\(\);/);
  assert.ok(popups.indexOf("prefers-reduced-motion") < popups.indexOf("runCycle()"));
});

test("pop-up art stays inside the gold palette", () => {
  const palette = new Set(["#d9bd7c", "#ead7a4", "#fff9ed", "#b18a51"]);
  const colors = [...popups.matchAll(/#[0-9a-f]{6}/gi)].map((match) =>
    match[0].toLowerCase(),
  );
  assert.ok(colors.length > 0);
  for (const color of colors) {
    assert.ok(palette.has(color), `off-palette color ${color}`);
  }
});
