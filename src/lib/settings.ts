import { useEffect, useState } from 'react'
import { detectLocale, type Locale } from './i18n'
import type { Currency } from './types'

const KEY = 'drip:settings'

export interface Settings {
  mainCurrency: Currency
  language: Locale
}

const defaults = (): Settings => ({ mainCurrency: 'ILS', language: detectLocale() })

function read(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Settings>
    return {
      mainCurrency: ['ILS', 'USD', 'EUR'].includes(saved.mainCurrency as string)
        ? (saved.mainCurrency as Currency)
        : 'ILS',
      language: saved.language === 'he' || saved.language === 'en' ? saved.language : detectLocale(),
    }
  } catch {
    return defaults()
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(read)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(settings)), [settings])
  const change = (changes: Partial<Settings>) => setSettings((s) => ({ ...s, ...changes }))
  return [settings, change] as const
}
