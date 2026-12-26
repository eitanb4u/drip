import { addMonths, today, type ISODate } from './dates'
import type { Subscription } from './types'
import type { NewSubscription } from './useSubscriptions'

/** A start date on `day` of last month, so the next charge lands on that day this month or next. */
function onDay(day: number, from: ISODate): ISODate {
  const lastMonth = addMonths(from.slice(0, 8) + '01', -1)
  return lastMonth.slice(0, 8) + String(day).padStart(2, '0')
}

/** Example subscriptions for trying Drip without typing anything. */
export function sampleSubscriptions(now: ISODate = today()): Subscription[] {
  const samples: NewSubscription[] = [
    { name: 'Netflix', price: 54.9, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(28, now), category: 'streaming', status: 'active' },
    { name: 'Spotify', price: 23.9, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(2, now), category: 'music', status: 'active' },
    { name: 'Claude Pro', price: 20, currency: 'USD', cycle: 'monthly', interval: 1, startDate: onDay(14, now), category: 'ai', status: 'active' },
    { name: 'iCloud+', price: 3.9, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(27, now), category: 'cloud', status: 'active' },
    { name: 'YouTube Premium', price: 29.9, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(9, now), category: 'streaming', status: 'active' },
    { name: 'Game Pass', price: 49.9, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(20, now), category: 'gaming', status: 'active' },
    { name: 'Domain renewal', price: 12, currency: 'USD', cycle: 'yearly', interval: 1, startDate: addMonths(onDay(1, now), 3), category: 'software', status: 'active' },
    { name: 'Gym', price: 199, currency: 'ILS', cycle: 'monthly', interval: 1, startDate: onDay(5, now), category: 'fitness', status: 'paused' },
  ]
  return samples.map((s, i) => ({ ...s, id: `sample-${i + 1}`, createdAt: new Date(0).toISOString() }))
}
