import { nextCharge } from '../lib/billing'
import { today } from '../lib/dates'
import { money, relativeDays, shortDate } from '../lib/format'
import type { Subscription } from '../lib/types'
import { CATEGORY_LABELS } from '../lib/labels'

const CYCLE_SHORT = { weekly: 'wk', monthly: 'mo', yearly: 'yr' } as const

export function SubscriptionList({ subscriptions }: { subscriptions: Subscription[] }) {
  const now = today()
  const rows = subscriptions
    .map((sub) => ({ sub, next: nextCharge(sub, now) }))
    .sort((a, b) => a.next.localeCompare(b.next) || a.sub.name.localeCompare(b.sub.name))

  return (
    <ul className="sub-list card">
      {rows.map(({ sub, next }) => (
        <li key={sub.id} className="sub-row">
          <span className="sub-avatar" aria-hidden="true">
            {sub.name.slice(0, 1).toUpperCase()}
          </span>
          <span className="sub-main">
            <strong>{sub.name}</strong>
            <span className="muted">{CATEGORY_LABELS[sub.category]}</span>
          </span>
          <span className="sub-next">
            <span>{shortDate(next)}</span>
            <span className="muted">{relativeDays(now, next)}</span>
          </span>
          <span className="sub-price">
            {money(sub.price, sub.currency)}
            <span className="muted">
              /{sub.interval > 1 ? `${sub.interval} ` : ''}
              {CYCLE_SHORT[sub.cycle]}
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
