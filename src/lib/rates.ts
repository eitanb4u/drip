import { useEffect, useState } from 'react'
import { FALLBACK_RATES_ILS, type Rates } from './totals'

const CACHE_KEY = 'drip:rates'
const MAX_AGE_MS = 12 * 60 * 60 * 1000
const URL = 'https://api.frankfurter.dev/v1/latest?base=EUR&symbols=ILS,USD'

export interface RatesState {
  rates: Rates
  /** The day the European Central Bank published them, or null for built-in rates. */
  date: string | null
  fetchedAt: number
}

/** Turns Frankfurter's EUR-based answer into "shekels per unit". */
export function parseRates(json: unknown): Rates | null {
  const r = (json as { rates?: Record<string, unknown> })?.rates
  const ils = r?.ILS
  const usd = r?.USD
  if (typeof ils !== 'number' || typeof usd !== 'number' || ils <= 0 || usd <= 0) return null
  return { ILS: 1, EUR: ils, USD: ils / usd }
}

function readCache(): RatesState | null {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null') as RatesState | null
    return cached && parseRates({ rates: { ILS: cached.rates.EUR, USD: cached.rates.EUR / cached.rates.USD } })
      ? cached
      : null
  } catch {
    return null
  }
}

/** Live rates, cached for 12 hours. Falls back to built-in rates when offline. */
export function useRates(): RatesState {
  const [state, setState] = useState<RatesState>(
    () => readCache() ?? { rates: FALLBACK_RATES_ILS, date: null, fetchedAt: 0 },
  )

  useEffect(() => {
    if (Date.now() - state.fetchedAt < MAX_AGE_MS) return
    const controller = new AbortController()
    fetch(URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { date?: string } | null) => {
        const rates = parseRates(json)
        if (!rates) return
        const next = { rates, date: json?.date ?? null, fetchedAt: Date.now() }
        localStorage.setItem(CACHE_KEY, JSON.stringify(next))
        setState(next)
      })
      .catch(() => {
        // Offline or blocked: keep the cached or built-in rates.
      })
    return () => controller.abort()
  }, [state.fetchedAt])

  return state
}
