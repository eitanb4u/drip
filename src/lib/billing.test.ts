import { describe, expect, it } from 'vitest'
import { chargeDate, chargesBetween, monthlyCost, nextCharge, yearlyCost } from './billing'
import { addMonths } from './dates'

const monthly = (startDate: string, interval = 1) => ({ cycle: 'monthly' as const, interval, startDate })

describe('addMonths', () => {
  it('keeps the day when the month has it', () => {
    expect(addMonths('2026-01-15', 1)).toBe('2026-02-15')
  })
  it('clamps to the last day of shorter months', () => {
    expect(addMonths('2026-01-31', 1)).toBe('2026-02-28')
    expect(addMonths('2028-01-31', 1)).toBe('2028-02-29')
  })
  it('crosses years in both directions', () => {
    expect(addMonths('2026-11-30', 3)).toBe('2027-02-28')
    expect(addMonths('2026-01-10', -1)).toBe('2025-12-10')
  })
})

describe('chargeDate', () => {
  it('returns to the 31st after a short month', () => {
    const sub = monthly('2026-01-31')
    expect([0, 1, 2, 3].map((n) => chargeDate(sub, n))).toEqual([
      '2026-01-31',
      '2026-02-28',
      '2026-03-31',
      '2026-04-30',
    ])
  })
  it('handles leap-day yearly plans', () => {
    const sub = { cycle: 'yearly' as const, interval: 1, startDate: '2028-02-29' }
    expect(chargeDate(sub, 1)).toBe('2029-02-28')
    expect(chargeDate(sub, 4)).toBe('2032-02-29')
  })
  it('steps weekly plans by 7 days times the interval', () => {
    const sub = { cycle: 'weekly' as const, interval: 2, startDate: '2026-12-28' }
    expect(chargeDate(sub, 1)).toBe('2027-01-11')
  })
})

describe('nextCharge', () => {
  it('is the start date before the plan begins', () => {
    expect(nextCharge(monthly('2027-01-05'), '2026-12-26')).toBe('2027-01-05')
  })
  it('includes a charge that falls on the day itself', () => {
    expect(nextCharge(monthly('2025-03-26'), '2026-12-26')).toBe('2026-12-26')
  })
  it('finds the next charge for plans that started long ago', () => {
    expect(nextCharge(monthly('2015-01-31'), '2026-12-26')).toBe('2026-12-31')
    expect(nextCharge(monthly('2026-01-31'), '2026-02-27')).toBe('2026-02-28')
  })
  it('respects the interval', () => {
    expect(nextCharge(monthly('2026-01-10', 3), '2026-02-01')).toBe('2026-04-10')
  })
})

describe('chargesBetween', () => {
  it('lists every charge in the range', () => {
    const sub = { cycle: 'weekly' as const, interval: 1, startDate: '2026-12-01' }
    expect(chargesBetween(sub, '2026-12-01', '2026-12-31')).toEqual([
      '2026-12-01',
      '2026-12-08',
      '2026-12-15',
      '2026-12-22',
      '2026-12-29',
    ])
  })
  it('does not drift after a month-end clamp', () => {
    expect(chargesBetween(monthly('2026-01-31'), '2026-02-01', '2026-05-31')).toEqual([
      '2026-02-28',
      '2026-03-31',
      '2026-04-30',
      '2026-05-31',
    ])
  })
  it('is empty when nothing is due', () => {
    expect(chargesBetween(monthly('2026-01-20'), '2026-12-21', '2026-12-31')).toEqual([])
  })
})

describe('costs', () => {
  it('turns every cycle into a yearly and monthly amount', () => {
    expect(yearlyCost({ price: 10, cycle: 'monthly', interval: 1 })).toBe(120)
    expect(yearlyCost({ price: 10, cycle: 'weekly', interval: 1 })).toBe(520)
    expect(monthlyCost({ price: 120, cycle: 'yearly', interval: 1 })).toBe(10)
    expect(monthlyCost({ price: 30, cycle: 'monthly', interval: 3 })).toBe(10)
  })
})
