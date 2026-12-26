import { describe, expect, it } from 'vitest'
import { chargesInMonth, monthGrid, monthStart, shiftMonth } from './calendar'
import type { Subscription } from './types'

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

describe('months', () => {
  it('finds the first day and moves across years', () => {
    expect(monthStart('2026-12-26')).toBe('2026-12-01')
    expect(shiftMonth('2026-12-01', 1)).toBe('2027-01-01')
    expect(shiftMonth('2026-01-01', -1)).toBe('2025-12-01')
  })
})

describe('monthGrid', () => {
  it('starts on Sunday and fills whole weeks', () => {
    // December 2026 starts on a Tuesday.
    const grid = monthGrid('2026-12-01')
    expect(grid.slice(0, 3)).toEqual([null, null, '2026-12-01'])
    expect(grid.length % 7).toBe(0)
    expect(grid.filter(Boolean)).toHaveLength(31)
  })
})

describe('chargesInMonth', () => {
  it('groups charges by day and skips inactive plans', () => {
    const subs = [
      sub({ name: 'A', startDate: '2026-01-28' }),
      sub({ name: 'B', startDate: '2026-11-28' }),
      sub({ name: 'W', cycle: 'weekly', startDate: '2026-12-07' }),
      sub({ name: 'Off', startDate: '2026-01-28', status: 'paused' }),
    ]
    const map = chargesInMonth(subs, '2026-12-01')
    expect(map.get('2026-12-28')?.map((c) => c.sub.name)).toEqual(['A', 'B', 'W'])
    expect([...map.keys()].sort()).toEqual(['2026-12-07', '2026-12-14', '2026-12-21', '2026-12-28'])
  })
})
