import { useEffect, useState } from 'react'
import type { Currency } from './types'

const KEY = 'drip:settings'

export interface Settings {
  mainCurrency: Currency
}

const DEFAULTS: Settings = { mainCurrency: 'ILS' }

function read(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>
    return {
      mainCurrency: ['ILS', 'USD', 'EUR'].includes(saved.mainCurrency as string)
        ? (saved.mainCurrency as Currency)
        : DEFAULTS.mainCurrency,
    }
  } catch {
    return DEFAULTS
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(read)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(settings)), [settings])
  const change = (changes: Partial<Settings>) => setSettings((s) => ({ ...s, ...changes }))
  return [settings, change] as const
}
