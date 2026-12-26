import { money } from '../lib/format'
import type { RatesState } from '../lib/rates'
import type { Settings } from '../lib/settings'
import { convert } from '../lib/totals'
import type { Currency } from '../lib/types'

type Props = {
  settings: Settings
  onChange: (changes: Partial<Settings>) => void
  rates: RatesState
  onClose: () => void
}

const CURRENCIES: Currency[] = ['ILS', 'USD', 'EUR']

export function SettingsPanel({ settings, onChange, rates, onClose }: Props) {
  const main = settings.mainCurrency
  return (
    <div className="form">
      <label className="field">
        <span>Show totals in</span>
        <select value={main} onChange={(e) => onChange({ mainCurrency: e.target.value as Currency })}>
          <option value="ILS">₪ Israeli shekel</option>
          <option value="USD">$ US dollar</option>
          <option value="EUR">€ Euro</option>
        </select>
      </label>

      <div className="field">
        <span>Exchange rates</span>
        <ul className="rates">
          {CURRENCIES.filter((c) => c !== main).map((c) => (
            <li key={c}>
              {money(1, c)} = {money(Math.round(convert(1, c, main, rates.rates) * 1000) / 1000, main)}
            </li>
          ))}
        </ul>
        <small className="muted">
          {rates.date
            ? `From the European Central Bank, published ${rates.date}.`
            : 'Built-in estimates. Live rates load when you are online.'}
        </small>
      </div>

      <div className="actions">
        <button type="button" className="btn primary" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  )
}
