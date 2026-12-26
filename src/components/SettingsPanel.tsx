import { useRef, useState } from 'react'
import { backupFileName, download, fromBackup, toBackup } from '../lib/backup'
import { money } from '../lib/format'
import { useT, type Locale } from '../lib/i18n'
import type { RatesState } from '../lib/rates'
import type { Settings } from '../lib/settings'
import { convert } from '../lib/totals'
import type { Currency, Subscription } from '../lib/types'

type Props = {
  settings: Settings
  onChange: (changes: Partial<Settings>) => void
  rates: RatesState
  subscriptions: Subscription[]
  onRestore: (list: Subscription[]) => void
  onClose: () => void
}

const CURRENCIES: Currency[] = ['ILS', 'USD', 'EUR']

export function SettingsPanel({ settings, onChange, rates, subscriptions, onRestore, onClose }: Props) {
  const t = useT()
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function restore(file: File) {
    const list = fromBackup(await file.text())
    if (!list) return setMessage(t.notABackup)
    if (!window.confirm(t.confirmRestore(list.length))) return
    onRestore(list)
    setMessage(t.restored(list.length))
  }
  const main = settings.mainCurrency
  return (
    <div className="form">
      <label className="field">
        <span>{t.language}</span>
        <select value={settings.language} onChange={(e) => onChange({ language: e.target.value as Locale })}>
          <option value="en">English</option>
          <option value="he">עברית</option>
        </select>
      </label>

      <label className="field">
        <span>{t.showTotalsIn}</span>
        <select value={main} onChange={(e) => onChange({ mainCurrency: e.target.value as Currency })}>
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {t.currencyNames[c]}
            </option>
          ))}
        </select>
      </label>

      <div className="field">
        <span>{t.exchangeRates}</span>
        <ul className="rates">
          {CURRENCIES.filter((c) => c !== main).map((c) => (
            <li key={c}>
              {money(1, c, t.intl)} = {money(Math.round(convert(1, c, main, rates.rates) * 1000) / 1000, main, t.intl)}
            </li>
          ))}
        </ul>
        <small className="muted">
          {rates.date ? t.ratesFrom(rates.date) : t.ratesBuiltIn}
        </small>
      </div>

      <div className="field">
        <span>{t.backup}</span>
        <small className="muted">{t.backupHint}</small>
        <div className="row wrap">
          <button
            type="button"
            className="btn ghost"
            onClick={() => download(toBackup(subscriptions), backupFileName())}
            disabled={subscriptions.length === 0}
          >
            {t.saveBackup}
          </button>
          <button type="button" className="btn ghost" onClick={() => fileInput.current?.click()}>
            {t.loadBackup}
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (file) void restore(file)
            }}
          />
        </div>
        {message && (
          <small className="notice" role="status">
            {message}
          </small>
        )}
      </div>

      <div className="actions">
        <button type="button" className="btn primary" onClick={onClose}>
          {t.done}
        </button>
      </div>
    </div>
  )
}
