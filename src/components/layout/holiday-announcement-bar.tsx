"use client";

import { useSyncExternalStore } from "react";

import {
  getHolidaySeason,
  getNextHolidayBoundary,
  type HolidaySeason,
} from "@/lib/holiday";

const SEASON_COPY: Record<HolidaySeason, string> = {
  christmas:
    "Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome.",
  "new-year": "Happy New Year from all of us at Liberty Digital, Rome.",
};

// Module-level so React subscribes once; re-checks whenever the tab becomes
// visible and schedules a one-shot re-read at each season boundary, so a tab
// left open across midnight switches live and the bar retires on Jan 7.
const MAX_SAFE_TIMEOUT_MS = 2 ** 31 - 1 - 60_000;

function subscribeToSeasonChanges(onStoreChange: () => void) {
  document.addEventListener("visibilitychange", onStoreChange);

  let boundaryTimer: number | undefined;
  const scheduleNextBoundary = () => {
    window.clearTimeout(boundaryTimer);
    const nextBoundary = getNextHolidayBoundary(new Date());
    if (nextBoundary === null) return;
    const delay = nextBoundary - Date.now();
    // Far-future boundaries (e.g. built months ahead of the season) are not
    // safe for setTimeout; those cases fall back to the visibility re-read.
    if (delay > MAX_SAFE_TIMEOUT_MS) return;
    boundaryTimer = window.setTimeout(() => {
      onStoreChange();
      scheduleNextBoundary();
    }, Math.max(0, delay) + 50);
  };
  scheduleNextBoundary();

  return () => {
    document.removeEventListener("visibilitychange", onStoreChange);
    window.clearTimeout(boundaryTimer);
  };
}

function getCurrentSeason(): HolidaySeason | null {
  return getHolidaySeason(new Date());
}

export function HolidayAnnouncementBar({
  initialSeason,
}: {
  initialSeason: HolidaySeason | null;
}) {
  // Marketing pages are prerendered at build time, so the server snapshot can
  // go stale; useSyncExternalStore re-reads the live season after hydration —
  // the greeting switches at midnight on Jan 1 and disappears once the season
  // is over, without a redeploy.
  const season = useSyncExternalStore(
    subscribeToSeasonChanges,
    getCurrentSeason,
    () => initialSeason,
  );

  if (season === null) return null;

  return (
    <div className="border-b border-[#d9bd7c]/20 bg-[#0e3527] px-4 py-2.5">
      <p className="text-center text-xs font-medium tracking-wide text-[#ead7a4] sm:text-sm">
        {SEASON_COPY[season]}
      </p>
    </div>
  );
}
