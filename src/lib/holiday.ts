export type HolidaySeason = "christmas" | "new-year";

// Rome (CET) and Lagos (WAT) are both UTC+1 across the holiday window,
// so one pair of instants serves both audiences' local midnights.
const CHRISTMAS_START = Date.parse("2026-12-20T00:00:00+01:00");
const NEW_YEAR_START = Date.parse("2027-01-01T00:00:00+01:00");
const SEASON_END = Date.parse("2027-01-07T00:00:00+01:00");

export function getHolidaySeason(date: Date): HolidaySeason | null {
  const time = date.getTime();
  if (time < CHRISTMAS_START || time >= SEASON_END) return null;
  return time < NEW_YEAR_START ? "christmas" : "new-year";
}