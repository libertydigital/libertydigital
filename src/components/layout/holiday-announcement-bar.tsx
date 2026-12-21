"use client";

import { useSyncExternalStore } from "react";

import { getHolidaySeason, type HolidaySeason } from "@/lib/holiday";

const SEASON_COPY: Record<HolidaySeason, string> = {
  christmas:
    "Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome.",
  "new-year": "Happy New Year from all of us at Liberty Digital, Rome.",
};

// Module-level so React subscribes once; re-checks whenever the tab becomes
// visible (covers devices that slept past a season boundary).
function subscribeToSeasonChanges(onStoreChange: () => void) {
  document.addEventListener("visibilitychange", onStoreChange);
  return () => document.removeEventListener("visibilitychange", onStoreChange);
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