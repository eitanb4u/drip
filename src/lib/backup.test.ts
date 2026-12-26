import { describe, expect, it } from 'vitest'
import { backupFileName, fromBackup, toBackup } from './backup'
import type { Subscription } from './types'

const sub: Subscription = {
  id: 'a',
  name: 'Spotify',
  price: 23.9,
  currency: 'ILS',
  cycle: 'monthly',
  interval: 1,
  startDate: '2025-06-02',
  category: 'music',
  status: 'active',
  createdAt: '2025-06-02T08:00:00.000Z',
}

describe('backup', () => {
  it('round-trips subscriptions', () => {
    expect(fromBackup(toBackup([sub]))).toEqual([sub])
  })
  it('refuses files that are not Drip backups', () => {
    expect(fromBackup('not json')).toBeNull()
    expect(fromBackup('{"subscriptions": []}')).toBeNull()
    expect(fromBackup('{"app": "drip"}')).toBeNull()
  })
  it('drops broken entries inside a real backup', () => {
    const text = JSON.stringify({ app: 'drip', version: 1, subscriptions: [sub, { name: 'no id' }] })
    expect(fromBackup(text)).toEqual([sub])
  })
  it('names the file by date', () => {
    expect(backupFileName(new Date('2026-12-27T10:00:00Z'))).toBe('drip-backup-2026-12-27.json')
  })
})
