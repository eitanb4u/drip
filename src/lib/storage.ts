import type { Category, Currency, Cycle, Status, Subscription } from './types'

export const STORAGE_KEY = 'drip:v1'

export interface SavedData {
  version: 1
  subscriptions: Subscription[]
}

const CYCLES: Cycle[] = ['weekly', 'monthly', 'yearly']
const CURRENCIES: Currency[] = ['ILS', 'USD', 'EUR']
const STATUSES: Status[] = ['active', 'paused', 'cancelled']
export const CATEGORIES: Category[] = [
  'streaming',
  'music',
  'software',
  'ai',
  'cloud',
  'gaming',
  'news',
  'fitness',
  'phone',
  'other',
]

const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)

/**
 * Checks one saved subscription and fills in safe defaults. Returns null for
 * anything that can't be a subscription, so one bad entry never breaks the app.
 */
export function parseSubscription(raw: unknown): Subscription | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (typeof r.id !== 'string' || typeof r.name !== 'string' || !r.name.trim()) return null
  if (typeof r.price !== 'number' || !Number.isFinite(r.price) || r.price < 0) return null
  if (!isDate(r.startDate)) return null
  return {
    id: r.id,
    name: r.name.trim(),
    price: r.price,
    currency: CURRENCIES.includes(r.currency as Currency) ? (r.currency as Currency) : 'ILS',
    cycle: CYCLES.includes(r.cycle as Cycle) ? (r.cycle as Cycle) : 'monthly',
    interval: Number.isInteger(r.interval) && (r.interval as number) > 0 ? (r.interval as number) : 1,
    startDate: r.startDate,
    category: CATEGORIES.includes(r.category as Category) ? (r.category as Category) : 'other',
    status: STATUSES.includes(r.status as Status) ? (r.status as Status) : 'active',
    note: typeof r.note === 'string' && r.note.trim() ? r.note.trim() : undefined,
    createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date(0).toISOString(),
  }
}

export function parseData(text: string | null): SavedData {
  const empty: SavedData = { version: 1, subscriptions: [] }
  if (!text) return empty
  try {
    const data = JSON.parse(text) as { subscriptions?: unknown }
    if (!Array.isArray(data?.subscriptions)) return empty
    return {
      version: 1,
      subscriptions: data.subscriptions
        .map(parseSubscription)
        .filter((s): s is Subscription => s !== null),
    }
  } catch {
    return empty
  }
}

export function load(storage: Pick<Storage, 'getItem'> = localStorage): SavedData {
  return parseData(storage.getItem(STORAGE_KEY))
}

export function save(data: SavedData, storage: Pick<Storage, 'setItem'> = localStorage): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(data))
}
