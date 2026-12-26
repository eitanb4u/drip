import { chargesBetween } from './billing'
import { addDays, daysInMonth, fromISO, toISO, type ISODate } from './dates'
import type { Subscription } from './types'

export interface Charge {
  date: ISODate
  sub: Subscription
}

/** First day of the month that contains `iso`. */
export function monthStart(iso: ISODate): ISODate {
  return iso.slice(0, 8) + '01'
}

export function shiftMonth(start: ISODate, months: number): ISODate {
  const d = fromISO(start)
  return toISO(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, 1)))
}

/** Every charge of every active subscription in the month, by date. */
export function chargesInMonth(subs: Subscription[], start: ISODate): Map<ISODate, Charge[]> {
  const d = fromISO(start)
  const end = addDays(start, daysInMonth(d.getUTCFullYear(), d.getUTCMonth()) - 1)
  const byDate = new Map<ISODate, Charge[]>()
  for (const sub of subs) {
    if (sub.status !== 'active') continue
    for (const date of chargesBetween(sub, start, end)) {
      byDate.set(date, [...(byDate.get(date) ?? []), { date, sub }])
    }
  }
  return byDate
}

/**
 * The days to draw for a month grid, from the Sunday before the 1st to the
 * Saturday after the last day. Days outside the month are null.
 */
export function monthGrid(start: ISODate): (ISODate | null)[] {
  const d = fromISO(start)
  const days = daysInMonth(d.getUTCFullYear(), d.getUTCMonth())
  const lead = d.getUTCDay()
  const cells: (ISODate | null)[] = Array(lead).fill(null)
  for (let i = 0; i < days; i++) cells.push(addDays(start, i))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}
