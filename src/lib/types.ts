export type Cycle = 'weekly' | 'monthly' | 'yearly'
export type Currency = 'ILS' | 'USD' | 'EUR'
export type Status = 'active' | 'paused' | 'cancelled'
export type Category =
  | 'streaming'
  | 'music'
  | 'software'
  | 'ai'
  | 'cloud'
  | 'gaming'
  | 'news'
  | 'fitness'
  | 'phone'
  | 'other'

export interface Subscription {
  id: string
  name: string
  /** Amount charged each time, in `currency`. */
  price: number
  currency: Currency
  cycle: Cycle
  /** Charged every `interval` cycles, e.g. 3 + monthly = every 3 months. */
  interval: number
  /** The first charge, as YYYY-MM-DD. Every later charge is counted from it. */
  startDate: string
  category: Category
  status: Status
  note?: string
  createdAt: string
}
