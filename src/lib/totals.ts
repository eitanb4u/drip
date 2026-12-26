import { chargesBetween, monthlyCost, yearlyCost } from './billing'
import { daysInMonth, fromISO, toISO, type ISODate } from './dates'
import type { Currency, Subscription } from './types'

/** How many units of `main` one unit of each currency is worth. */
export type Rates = Record<Currency, number>

/** Rough rates in shekels, used until live rates are loaded. */
export const FALLBACK_RATES_ILS: Rates = { ILS: 1, USD: 3.3, EUR: 3.53 }

export function convert(amount: number, from: Currency, to: Currency, ratesInILS: Rates): number {
  if (from === to) return amount
  return (amount * ratesInILS[from]) / ratesInILS[to]
}

export function endOfMonth(iso: ISODate): ISODate {
  const d = fromISO(iso)
  return toISO(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), daysInMonth(d.getUTCFullYear(), d.getUTCMonth()))))
}

export interface Totals {
  perMonth: number
  perYear: number
  /** Charges from today to the end of this month, today included. */
  leftThisMonth: number
  chargesLeftThisMonth: number
  activeCount: number
}

/** Totals for active subscriptions, in the `main` currency. */
export function totals(subs: Subscription[], main: Currency, ratesInILS: Rates, now: ISODate): Totals {
  const active = subs.filter((s) => s.status === 'active')
  const to = (amount: number, from: Currency) => convert(amount, from, main, ratesInILS)
  let leftThisMonth = 0
  let chargesLeftThisMonth = 0
  for (const sub of active) {
    const due = chargesBetween(sub, now, endOfMonth(now))
    chargesLeftThisMonth += due.length
    leftThisMonth += due.length * to(sub.price, sub.currency)
  }
  return {
    perMonth: active.reduce((sum, s) => sum + to(monthlyCost(s), s.currency), 0),
    perYear: active.reduce((sum, s) => sum + to(yearlyCost(s), s.currency), 0),
    leftThisMonth,
    chargesLeftThisMonth,
    activeCount: active.length,
  }
}
