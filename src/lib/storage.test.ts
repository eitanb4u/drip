import { describe, expect, it } from 'vitest'
import { load, parseData, save, STORAGE_KEY } from './storage'

const valid = {
  id: 'a',
  name: ' Netflix ',
  price: 54.9,
  currency: 'ILS',
  cycle: 'monthly',
  interval: 1,
  startDate: '2026-01-05',
  category: 'streaming',
  status: 'active',
  createdAt: '2026-01-05T10:00:00.000Z',
}

describe('parseData', () => {
  it('starts empty with nothing saved or broken JSON', () => {
    expect(parseData(null).subscriptions).toEqual([])
    expect(parseData('{oops').subscriptions).toEqual([])
    expect(parseData('{"subscriptions": 5}').subscriptions).toEqual([])
  })

  it('keeps valid entries and trims names', () => {
    const [sub] = parseData(JSON.stringify({ subscriptions: [valid] })).subscriptions
    expect(sub.name).toBe('Netflix')
    expect(sub.price).toBe(54.9)
  })

  it('drops entries that cannot be subscriptions', () => {
    const bad = [{ ...valid, price: -1 }, { ...valid, name: '' }, { ...valid, startDate: 'soon' }, 'x', null]
    expect(parseData(JSON.stringify({ subscriptions: [valid, ...bad] })).subscriptions).toHaveLength(1)
  })

  it('fills safe defaults for unknown values', () => {
    const odd = { ...valid, currency: 'GBP', cycle: 'daily', interval: 0, category: 'pets', status: '?' }
    const [sub] = parseData(JSON.stringify({ subscriptions: [odd] })).subscriptions
    expect(sub).toMatchObject({ currency: 'ILS', cycle: 'monthly', interval: 1, category: 'other', status: 'active' })
  })
})

describe('load and save', () => {
  it('round-trips through storage', () => {
    const store = new Map<string, string>()
    const storage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
    }
    const data = parseData(JSON.stringify({ subscriptions: [valid] }))
    save(data, storage)
    expect(store.has(STORAGE_KEY)).toBe(true)
    expect(load(storage)).toEqual(data)
  })
})
