import { nextCharge } from '../lib/billing'
import { today } from '../lib/dates'
import { money, relativeDays, shortDate } from '../lib/format'
import { useT } from '../lib/i18n'
import type { Subscription } from '../lib/types'


type Props = { subscriptions: Subscription[]; onSelect: (sub: Subscription) => void }

export function SubscriptionList({ subscriptions, onSelect }: Props) {
  const t = useT()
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
              <strong>
                <bdi>{sub.name}</bdi>
              </strong>
              <span className="muted">{t.categories[sub.category]}</span>
            </span>
            <span className="sub-next">
              {next ? (
                <>
                  <span>{shortDate(next, t.intl)}</span>
                  <span className="muted">{relativeDays(now, next, t.intl)}</span>
                </>
              ) : (
                <span className="pill">{t.statuses[sub.status]}</span>
              )}
            </span>
            <span className="sub-price">
              {money(sub.price, sub.currency, t.intl)}
              <span className="muted">{t.perCycle(sub.cycle, sub.interval)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
