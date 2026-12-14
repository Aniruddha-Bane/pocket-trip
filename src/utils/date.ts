/**
 * Date helpers. Trip dates are stored as local calendar days ("YYYY-MM-DD"),
 * never as instants, so a trip never shifts a day when the time zone changes.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export function today(): string {
  return toISODate(new Date());
}

/** Whole days from `from` to `to` (positive when `to` is later). */
export function daysBetween(from: string, to: string): number {
  const ms = parseISODate(to).getTime() - parseISODate(from).getTime();
  return Math.round(ms / 86_400_000);
}

/** Number of calendar days a trip covers, inclusive. */
export function tripLength(startDate: string, endDate: string): number {
  return daysBetween(startDate, endDate) + 1;
}

/** Every day of the trip, in order. */
export function tripDays(startDate: string, endDate: string): string[] {
  return Array.from({ length: tripLength(startDate, endDate) }, (_, i) => addDays(startDate, i));
}

/** "12–18 Jan", "28 Jan – 3 Feb", "28 Dec 2026 – 3 Jan 2027" */
export function formatRange(startDate: string, endDate: string): string {
  const s = parseISODate(startDate);
  const e = parseISODate(endDate);
  const sameYear = s.getFullYear() === e.getFullYear();
  const showYear = !sameYear || s.getFullYear() !== new Date().getFullYear();
  if (sameYear && s.getMonth() === e.getMonth()) {
    if (s.getDate() === e.getDate()) return formatDay(startDate, showYear);
    return `${s.getDate()}–${e.getDate()} ${MONTHS[s.getMonth()]}${showYear ? ` ${s.getFullYear()}` : ""}`;
  }
  const yearSuffix = (d: Date) => (showYear ? ` ${d.getFullYear()}` : "");
  return `${s.getDate()} ${MONTHS[s.getMonth()]}${sameYear ? "" : yearSuffix(s)} – ${e.getDate()} ${MONTHS[e.getMonth()]}${yearSuffix(e)}`;
}

/** "14 Mar" or "14 Mar 2027" */
export function formatDay(iso: string, withYear = false): string {
  const d = parseISODate(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${withYear ? ` ${d.getFullYear()}` : ""}`;
}

export function formatLongDay(iso: string): string {
  const d = parseISODate(iso);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function dayOfMonth(iso: string): string {
  return String(parseISODate(iso).getDate()).padStart(2, "0");
}

export function monthShort(iso: string): string {
  return MONTHS[parseISODate(iso).getMonth()];
}

export function weekdayInitial(iso: string): string {
  return WEEKDAYS[parseISODate(iso).getDay()].charAt(0);
}

/** "Today", "Tomorrow", "In 12 days", "Day 3 of 7", "Ended" */
export function countdownLabel(startDate: string, endDate: string, now = today()): string {
  const untilStart = daysBetween(now, startDate);
  if (untilStart > 1) return `In ${untilStart} days`;
  if (untilStart === 1) return "Tomorrow";
  if (untilStart === 0) return "Starts today";
  const untilEnd = daysBetween(now, endDate);
  if (untilEnd >= 0) {
    return `Day ${daysBetween(startDate, now) + 1} of ${tripLength(startDate, endDate)}`;
  }
  return "Ended";
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function timeFromDate(date: Date): string {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function dateFromTime(time: string): Date {
  const [h, m] = time.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}
