/** Days as "2026-12-24", counted in UTC so that no clock change can move them. */

const at = (day: string) => new Date(`${day}T00:00:00Z`)
const text = (d: Date) => d.toISOString().slice(0, 10)

export const isDay = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(at(day).getTime()) && text(at(day)) === day

/** Today where the reader is. */
export function today(now = new Date()): string {
  return text(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())))
}

export function addDays(day: string, n: number): string {
  const d = at(day)
  d.setUTCDate(d.getUTCDate() + n)
  return text(d)
}

/** The same day in another month, or that month's last day when it is shorter. */
export function addMonths(day: string, n: number): string {
  const d = at(day)
  const wanted = d.getUTCDate()
  d.setUTCDate(1)
  d.setUTCMonth(d.getUTCMonth() + n)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
  d.setUTCDate(Math.min(wanted, last))
  return text(d)
}

/** 0 for Sunday, the first day of the week here. */
export const weekday = (day: string) => at(day).getUTCDay()

/** The weeks of the month that holds this day, Sunday first; days of other months are left empty. */
export function weeks(day: string): (string | null)[][] {
  const first = `${day.slice(0, 7)}-01`
  const cells: (string | null)[] = Array(weekday(first)).fill(null)
  for (let d = first; d.slice(0, 7) === day.slice(0, 7); d = addDays(d, 1)) cells.push(d)
  while (cells.length % 7) cells.push(null)
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7))
}

export const arabic = (day: string, how: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ar", { calendar: "gregory", numberingSystem: "latn", timeZone: "UTC", ...how }).format(at(day))
