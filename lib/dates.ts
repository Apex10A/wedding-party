// Weddings happen in Nigeria, so show Nigerian time wherever the guest or server is.
const TIME_ZONE = "Africa/Lagos";
const LAGOS_OFFSET_MS = 3_600_000; // UTC+1 all year: Nigeria has no daylight saving
const DAY_MS = 86_400_000;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** Read piece by piece, because browsers disagree on the commas in between. */
function dateParts(iso: string) {
  const parts = dateFormat.formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return { weekday: get("weekday"), day: get("day"), month: get("month"), year: get("year") };
}

/** "Sat 13 Feb" */
export function formatDay(iso: string): string {
  const { weekday, day, month } = dateParts(iso);
  return `${weekday} ${day} ${month}`;
}

export const formatTime = (iso: string) => timeFormat.format(new Date(iso));

/** Every wedding day in one line: "11 · 12 · 13 Feb 2027". Expects dates in order. */
export function formatDateLine(isos: string[]): string {
  const dates = isos.map(dateParts);
  const labels = dates.map(({ day, month, year }, i) => {
    const next = dates[i + 1];
    // Month and year are only written where they are about to change.
    if (next?.year !== year) return `${day} ${month} ${year}`;
    if (next.month !== month) return `${day} ${month}`;
    return day === next.day ? null : day;
  });
  return labels.filter((label) => label !== null).join(" · ");
}

/** Number of the calendar day in Nigeria. Subtract two to get the days between. */
export const lagosDay = (ms: number) => Math.floor((ms + LAGOS_OFFSET_MS) / DAY_MS);

/** Text for the round hero sticker: before, during and after the celebrations. */
export function countdown(firstIso: string, lastIso: string, today: number) {
  const days = lagosDay(Date.parse(firstIso)) - today;
  if (days > 0) return { big: String(days), small: days === 1 ? "day to go" : "days to go" };
  if (today <= lagosDay(Date.parse(lastIso))) return { big: "Now", small: "party time" };
  return { big: "Just", small: "married" };
}
