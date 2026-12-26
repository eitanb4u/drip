import { money } from '../lib/format'
import type { Totals } from '../lib/totals'
import type { Currency } from '../lib/types'

type Props = { totals: Totals; currency: Currency }

export function Summary({ totals, currency }: Props) {
  return (
    <section className="summary">
      <div className="stat card hero-stat">
        <span className="stat-label">Per month</span>
        <strong className="stat-value">{money(Math.round(totals.perMonth), currency)}</strong>
        <span className="stat-sub">
          {totals.activeCount} active {totals.activeCount === 1 ? 'subscription' : 'subscriptions'}
        </span>
      </div>
      <div className="stat card">
        <span className="stat-label">Per year</span>
        <strong className="stat-value">{money(Math.round(totals.perYear), currency)}</strong>
        <span className="stat-sub muted">at today's prices</span>
      </div>
      <div className="stat card">
        <span className="stat-label">Left this month</span>
        <strong className="stat-value">{money(Math.round(totals.leftThisMonth), currency)}</strong>
        <span className="stat-sub muted">
          {totals.chargesLeftThisMonth === 0
            ? 'nothing else due'
            : `${totals.chargesLeftThisMonth} ${totals.chargesLeftThisMonth === 1 ? 'charge' : 'charges'} to go`}
        </span>
      </div>
    </section>
  )
}
