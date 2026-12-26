import { money } from '../lib/format'
import { useT } from '../lib/i18n'
import type { Totals } from '../lib/totals'
import type { Currency } from '../lib/types'

type Props = { totals: Totals; currency: Currency }

export function Summary({ totals, currency }: Props) {
  const t = useT()
  return (
    <section className="summary">
      <div className="stat card hero-stat">
        <span className="stat-label">{t.perMonth}</span>
        <strong className="stat-value">{money(Math.round(totals.perMonth), currency, t.intl)}</strong>
        <span className="stat-sub">{t.activeCount(totals.activeCount)}</span>
      </div>
      <div className="stat card">
        <span className="stat-label">{t.perYear}</span>
        <strong className="stat-value">{money(Math.round(totals.perYear), currency, t.intl)}</strong>
        <span className="stat-sub muted">{t.atTodaysPrices}</span>
      </div>
      <div className="stat card">
        <span className="stat-label">{t.leftThisMonth}</span>
        <strong className="stat-value">{money(Math.round(totals.leftThisMonth), currency, t.intl)}</strong>
        <span className="stat-sub muted">
          {totals.chargesLeftThisMonth === 0 ? t.nothingDue : t.chargesToGo(totals.chargesLeftThisMonth)}
        </span>
      </div>
    </section>
  )
}
