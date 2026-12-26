import { nextCharge } from '../lib/billing'
import { today } from '../lib/dates'
import { money, relativeDays, shortDate } from '../lib/format'
import { CATEGORY_LABELS } from '../lib/labels'
import type { Subscription } from '../lib/types'

const CYCLE_SHORT = { weekly: 'wk', monthly: 'mo', yearly: 'yr' } as const
const STATUS_LABEL = { paused: 'Paused', cancelled: 'Cancelled' } as const

type Props = { subscriptions: Subscription[]; onSelect: (sub: Subscription) => void }

export function SubscriptionList({ subscriptions, onSelect }: Props) {
  const now = today()
  const rows = subscriptions
    .map((sub) => ({ sub, next: sub.status === 'active' ? nextCharge(sub, now) : null }))
    .sort((a, b) => {
      // Active first, by next charge; paused and cancelled at the bottom.
      if (a.next && b.next) return a.next.localeCompare(b.next) || a.sub.name.localeCompare(b.sub.name)
      if (a.next) return -1
      if (b.next) return 1
      return a.sub.name.localeCompare(b.sub.name)
    })

  return (
    <ul className="sub-list card">
      {rows.map(({ sub, next }) => (
        <li key={sub.id}>
          <button className={`sub-row ${sub.status}`} onClick={() => onSelect(sub)}>
            <span className="sub-avatar" aria-hidden="true">
              {sub.name.slice(0, 1).toUpperCase()}
            </span>
            <span className="sub-main">
              <strong>{sub.name}</strong>
              <span className="muted">{CATEGORY_LABELS[sub.category]}</span>
            </span>
            <span className="sub-next">
              {next ? (
                <>
                  <span>{shortDate(next)}</span>
                  <span className="muted">{relativeDays(now, next)}</span>
                </>
              ) : (
                <span className="pill">{STATUS_LABEL[sub.status as keyof typeof STATUS_LABEL]}</span>
              )}
            </span>
            <span className="sub-price">
              {money(sub.price, sub.currency)}
              <span className="muted">
                /{sub.interval > 1 ? `${sub.interval} ` : ''}
                {CYCLE_SHORT[sub.cycle]}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
