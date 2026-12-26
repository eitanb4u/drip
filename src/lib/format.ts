import { diffDays, fromISO, type ISODate } from './dates'
import type { Currency } from './types'

export function money(amount: number, currency: Currency, locale = 'en'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function shortDate(iso: ISODate, locale = 'en'): string {
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(fromISO(iso))
}

export function relativeDays(from: ISODate, to: ISODate, locale = 'en'): string {
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(diffDays(from, to), 'day')
}
