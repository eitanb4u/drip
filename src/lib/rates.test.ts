import { describe, expect, it } from 'vitest'
import { parseRates } from './rates'

describe('parseRates', () => {
  it('turns EUR-based rates into shekels per unit', () => {
    const rates = parseRates({ base: 'EUR', rates: { ILS: 4, USD: 1.25 } })
    expect(rates).toEqual({ ILS: 1, EUR: 4, USD: 3.2 })
  })
  it('rejects broken answers', () => {
    expect(parseRates(null)).toBeNull()
    expect(parseRates({ rates: { ILS: 4 } })).toBeNull()
    expect(parseRates({ rates: { ILS: 0, USD: 1 } })).toBeNull()
  })
})
