/**
 * Calendar dates as `YYYY-MM-DD` strings. Math runs on UTC so daylight saving
 * time never moves a charge to another day.
 */
export type ISODate = string

const DAY_MS = 86_400_000

export function toISO(date: Date): ISODate {
  return date.toISOString().slice(0, 10)
}

export function fromISO(iso: ISODate): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/** Today on the user's own calendar, as YYYY-MM-DD. */
export function today(now: Date = new Date()): ISODate {
  return toISO(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())))
}

export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
}

export function addDays(iso: ISODate, days: number): ISODate {
  return toISO(new Date(fromISO(iso).getTime() + days * DAY_MS))
}

/**
 * Adds months while keeping the original day of the month where it exists.
 * Jan 31 + 1 month = Feb 28 (or 29), and + 2 months = Mar 31 again.
 */
export function addMonths(iso: ISODate, months: number): ISODate {
  const start = fromISO(iso)
  const total = start.getUTCMonth() + months
  const year = start.getUTCFullYear() + Math.floor(total / 12)
  const month = ((total % 12) + 12) % 12
  const day = Math.min(start.getUTCDate(), daysInMonth(year, month))
  return toISO(new Date(Date.UTC(year, month, day)))
}

export function diffDays(from: ISODate, to: ISODate): number {
  return Math.round((fromISO(to).getTime() - fromISO(from).getTime()) / DAY_MS)
}
