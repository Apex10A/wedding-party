// Weddings happen in Nigeria, so show Nigerian time wherever the guest or server is.
const TIME_ZONE = "Africa/Lagos";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
export const formatTime = (iso: string) => timeFormat.format(new Date(iso));

export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

/** Time left until a moment, or null once it has arrived. */
export function timeLeft(targetMs: number, nowMs: number): TimeLeft | null {
  const total = Math.ceil((targetMs - nowMs) / 1000);
  if (total <= 0) return null;
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor(total / 3_600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}
