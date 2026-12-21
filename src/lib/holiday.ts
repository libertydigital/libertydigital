export type HolidaySeason = "christmas" | "new-year";

// Rome (CET) and Lagos (WAT) are both UTC+1 across the holiday window,
// so one pair of instants serves both audiences' local midnights.
const CHRISTMAS_START = Date.parse("2026-12-20T00:00:00+01:00");
const NEW_YEAR_START = Date.parse("2027-01-01T00:00:00+01:00");
const SEASON_END = Date.parse("2027-01-07T00:00:00+01:00");

export function getHolidaySeason(date: Date): HolidaySeason | null {
  const time = date.getTime();
  if (Number.isNaN(time)) return null;
  if (time < CHRISTMAS_START || time >= SEASON_END) return null;
  return time < NEW_YEAR_START ? "christmas" : "new-year";
}

/**
 * Timestamp of the next instant at which the season state changes (start of
 * the season, the midnight switch, or the season end); null once the season
 * is over. Lets clients schedule a one-shot re-read so a tab left open
 * across a boundary updates live.
 */
export function getNextHolidayBoundary(date: Date): number | null {
  const time = date.getTime();
  if (Number.isNaN(time)) return null;
  if (time < CHRISTMAS_START) return CHRISTMAS_START;
  if (time < NEW_YEAR_START) return NEW_YEAR_START;
  if (time < SEASON_END) return SEASON_END;
  return null;
}
