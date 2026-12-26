import { useCallback, useEffect, useState } from 'react'
import { load, save } from './storage'
import type { Subscription } from './types'

export type NewSubscription = Omit<Subscription, 'id' | 'createdAt'>

/** All subscriptions, saved to this browser on every change. */
export function useSubscriptions() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(() => load().subscriptions)

  useEffect(() => {
    save({ version: 1, subscriptions })
  }, [subscriptions])

  // Keep other open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key.startsWith('drip:')) setSubscriptions(load().subscriptions)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((sub: NewSubscription) => {
    const created: Subscription = { ...sub, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    setSubscriptions((list) => [...list, created])
    return created
  }, [])

  const update = useCallback((id: string, changes: Partial<NewSubscription>) => {
    setSubscriptions((list) => list.map((s) => (s.id === id ? { ...s, ...changes } : s)))
  }, [])

  const remove = useCallback((id: string) => {
    setSubscriptions((list) => list.filter((s) => s.id !== id))
  }, [])

  const replaceAll = useCallback((list: Subscription[]) => setSubscriptions(list), [])

  return { subscriptions, add, update, remove, replaceAll }
}
