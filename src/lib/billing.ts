import { addDays, addMonths, diffDays, type ISODate } from './dates'
import type { Subscription } from './types'

type Billable = Pick<Subscription, 'cycle' | 'interval' | 'startDate'>

/** The date of the n-th charge, where n = 0 is `startDate`. */
export function chargeDate(sub: Billable, n: number): ISODate {
  const step = Math.max(1, sub.interval)
  switch (sub.cycle) {
    case 'weekly':
      return addDays(sub.startDate, 7 * step * n)
    case 'monthly':
      return addMonths(sub.startDate, step * n)
    case 'yearly':
      return addMonths(sub.startDate, 12 * step * n)
  }
}

/** The first charge on or after `from`. */
export function nextCharge(sub: Billable, from: ISODate): ISODate {
  if (from <= sub.startDate) return sub.startDate
  // Jump close to `from` first, then walk forward: fast even for old start dates.
  const days = diffDays(sub.startDate, from)
  // Use the longest possible cycle so the jump can never overshoot.
  const approxDays = { weekly: 7, monthly: 31, yearly: 366 }[sub.cycle] * Math.max(1, sub.interval)
  let n = Math.max(0, Math.floor(days / approxDays) - 1)
  while (chargeDate(sub, n) < from) n++
  return chargeDate(sub, n)
}

/** Every charge from `start` to `end`, both included. */
export function chargesBetween(sub: Billable, start: ISODate, end: ISODate): ISODate[] {
  const dates: ISODate[] = []
  let date = nextCharge(sub, start)
  let n = 0
  while (date <= end) {
    dates.push(date)
    // Count from startDate each time so month-end days don't drift.
    while (chargeDate(sub, n) <= date) n++
    date = chargeDate(sub, n)
  }
  return dates
}

const PER_YEAR = { weekly: 52, monthly: 12, yearly: 1 } as const

/** What a subscription costs over a year, in its own currency. */
export function yearlyCost(sub: Pick<Subscription, 'price' | 'cycle' | 'interval'>): number {
  return (sub.price * PER_YEAR[sub.cycle]) / Math.max(1, sub.interval)
}

/** The average monthly cost, in its own currency. */
export function monthlyCost(sub: Pick<Subscription, 'price' | 'cycle' | 'interval'>): number {
  return yearlyCost(sub) / 12
}
