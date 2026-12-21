"use client";

import { useEffect, useState } from "react";

import { getHolidaySeason, type HolidaySeason } from "@/lib/holiday";

const SEASON_COPY: Record<HolidaySeason, string> = {
  christmas:
    "Wishing you a joyful Christmas and a blessed New Year — from Liberty Digital, Rome.",
  "new-year": "Happy New Year from all of us at Liberty Digital, Rome.",
};

export function HolidayAnnouncementBar({
  initialSeason,
}: {
  initialSeason: HolidaySeason | null;
}) {
  const [season, setSeason] = useState<HolidaySeason | null>(initialSeason);

  // Marketing pages can be prerendered at build time, so the season is
  // re-evaluated after mount: the greeting switches at midnight on Jan 1
  // without a redeploy and disappears once the season is over.
  useEffect(() => {
    setSeason(getHolidaySeason(new Date()));
  }, []);

  if (season === null) return null;

  return (
    <div className="border-b border-[#d9bd7c]/20 bg-[#0e3527] px-4 py-2.5">
      <p className="text-center text-xs font-medium tracking-wide text-[#ead7a4] sm:text-sm">
        {SEASON_COPY[season]}
      </p>
    </div>
  );
}