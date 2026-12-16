/** Date and time helpers. Attendance days and times are always in India time, whatever the device or server zone. */
export const TZ = "Asia/Kolkata";

/** "YYYY-MM-DD" for a moment, in India time. */
export function dayKey(d: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** "YYYY-MM" for a moment, in India time. */
export const monthKey = (d: Date = new Date()) => dayKey(d).slice(0, 7);

/** The Date for a wall-clock time on a day in India time (India has no daylight saving: always +05:30). */
export const istDate = (day: string, time: string) => new Date(`${day}T${time}:00+05:30`);

export const formatTime = (d?: Date | string | null) =>
  d ? new Intl.DateTimeFormat("en-IN", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(d)) : "—";

/** "HH:mm" in India time, for <input type="time">. */
export const timeInput = (d?: Date | string | null) =>
  d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(d)) : "";

export const formatDay = (day: string, opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...opts }).format(new Date(`${day}T00:00:00Z`));

export const formatMonth = (month: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(`${month}-01T00:00:00Z`));

/** Weekday of a "YYYY-MM-DD" day (0 = Sunday). */
export const weekday = (day: string) => new Date(`${day}T00:00:00Z`).getUTCDay();

/** The institute is closed on Sunday. */
export const isOffDay = (day: string) => weekday(day) === 0;

/** Every day of a "YYYY-MM" month. */
export function daysOfMonth(month: string) {
  const [y, m] = month.split("-").map(Number);
  const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
}

/** Milliseconds worked; an open check-in counts up to `now`. */
export function workedMs(checkIn?: Date | string | null, checkOut?: Date | string | null, now = new Date()) {
  if (!checkIn) return 0;
  const end = checkOut ? new Date(checkOut) : now;
  return Math.max(0, end.getTime() - new Date(checkIn).getTime());
}

export function formatDuration(ms: number) {
  if (!ms) return "—";
  const mins = Math.round(ms / 60000);
  return `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, "0")}m`;
}

/** Shifts a "YYYY-MM" month by n months. */
export function addMonths(month: string, n: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
