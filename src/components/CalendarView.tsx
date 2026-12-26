import { useState } from 'react'
import { chargesInMonth, monthGrid, monthStart, shiftMonth } from '../lib/calendar'
import { fromISO, today } from '../lib/dates'
import { money } from '../lib/format'
import { useT } from '../lib/i18n'
import { convert, type Rates } from '../lib/totals'
import type { Currency, Subscription } from '../lib/types'

type Props = {
  subscriptions: Subscription[]
  currency: Currency
  rates: Rates
  onSelect: (sub: Subscription) => void
}

const MAX_CHIPS = 2

export function CalendarView({ subscriptions, currency, rates, onSelect }: Props) {
  const t = useT()
  const now = today()
  const [month, setMonth] = useState(() => monthStart(now))
  const charges = chargesInMonth(subscriptions, month)
  const total = [...charges.values()].flat().reduce((sum, c) => sum + convert(c.sub.price, c.sub.currency, currency, rates), 0)

  const title = new Intl.DateTimeFormat(t.intl, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(fromISO(month))
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(t.intl, { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 10, 1 + i))),
  )

  return (
    <section className="calendar card">
      <header className="cal-head">
        <button className="btn ghost icon" onClick={() => setMonth(shiftMonth(month, -1))} aria-label={t.previousMonth}>
          ‹
        </button>
        <div className="cal-title">
          <h2>{title}</h2>
          <span className="muted">{t.inCharges(money(Math.round(total), currency, t.intl))}</span>
        </div>
        <button className="btn ghost icon" onClick={() => setMonth(shiftMonth(month, 1))} aria-label={t.nextMonth}>
          ›
        </button>
      </header>

      <div className="cal-grid" role="grid">
        {weekdays.map((d) => (
          <div key={d} className="cal-weekday" role="columnheader">
            {d}
          </div>
        ))}
        {monthGrid(month).map((date, i) => {
          if (!date) return <div key={`pad-${i}`} className="cal-cell pad" />
          const day = charges.get(date) ?? []
          return (
            <div key={date} className={`cal-cell${date === now ? ' today' : ''}${day.length ? ' has' : ''}`} role="gridcell">
              <span className="cal-day">{Number(date.slice(8))}</span>
              {day.slice(0, MAX_CHIPS).map(({ sub }) => (
                <button key={sub.id} className="cal-chip" onClick={() => onSelect(sub)} title={`${sub.name} · ${money(sub.price, sub.currency, t.intl)}`}>
                  <bdi>{sub.name}</bdi>
                </button>
              ))}
              {day.length > MAX_CHIPS && <span className="cal-more">+{day.length - MAX_CHIPS}</span>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
