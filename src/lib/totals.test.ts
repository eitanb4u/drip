import { describe, expect, it } from 'vitest'
import { convert, endOfMonth, totals, type Rates } from './totals'
import type { Subscription } from './types'

const rates: Rates = { ILS: 1, USD: 4, EUR: 5 }

const sub = (over: Partial<Subscription>): Subscription => ({
  id: crypto.randomUUID(),
  name: 'x',
  price: 10,
  currency: 'ILS',
  cycle: 'monthly',
  interval: 1,
  startDate: '2026-01-01',
  category: 'other',
  status: 'active',
  createdAt: '',
  ...over,
})

describe('convert', () => {
  it('goes through shekels between any two currencies', () => {
    expect(convert(10, 'USD', 'ILS', rates)).toBe(40)
    expect(convert(40, 'ILS', 'USD', rates)).toBe(10)
    expect(convert(10, 'EUR', 'USD', rates)).toBe(12.5)
  })
})

describe('endOfMonth', () => {
  it('finds the last day, including February', () => {
    expect(endOfMonth('2026-12-26')).toBe('2026-12-31')
    expect(endOfMonth('2028-02-03')).toBe('2028-02-29')
  })
})

describe('totals', () => {
  const list = [
    sub({ price: 50, startDate: '2026-01-28' }), // charges Dec 28
    sub({ price: 10, currency: 'USD', startDate: '2026-01-10' }), // charged Dec 10, already past
    sub({ price: 120, cycle: 'yearly', startDate: '2026-12-30' }), // first charge Dec 30
    sub({ price: 999, status: 'cancelled' }),
    sub({ price: 999, status: 'paused' }),
  ]
  const t = totals(list, 'ILS', rates, '2026-12-26')

  it('counts only active subscriptions', () => {
    expect(t.activeCount).toBe(3)
  })
  it('converts to the main currency', () => {
    expect(t.perMonth).toBe(50 + 40 + 10)
    expect(t.perYear).toBe(600 + 480 + 120)
  })
  it('sums what is still due this month', () => {
    expect(t.chargesLeftThisMonth).toBe(2)
    expect(t.leftThisMonth).toBe(50 + 120)
  })
  it('works in another main currency', () => {
    expect(totals(list, 'USD', rates, '2026-12-26').perMonth).toBe(25)
  })
})
