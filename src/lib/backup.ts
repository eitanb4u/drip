import { parseData } from './storage'
import type { Subscription } from './types'

export interface Backup {
  app: 'drip'
  version: 1
  exportedAt: string
  subscriptions: Subscription[]
}

export function toBackup(subscriptions: Subscription[], now = new Date()): string {
  const backup: Backup = { app: 'drip', version: 1, exportedAt: now.toISOString(), subscriptions }
  return JSON.stringify(backup, null, 2)
}

/** Reads a backup file. Returns null when it isn't a Drip backup at all. */
export function fromBackup(text: string): Subscription[] | null {
  try {
    const json = JSON.parse(text) as { app?: unknown; subscriptions?: unknown }
    if (json?.app !== 'drip' || !Array.isArray(json.subscriptions)) return null
  } catch {
    return null
  }
  // Same checks as data saved in the browser: bad entries are dropped.
  return parseData(text).subscriptions
}

export function backupFileName(now = new Date()): string {
  return `drip-backup-${now.toISOString().slice(0, 10)}.json`
}

export function download(text: string, fileName: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: fileName })
  a.click()
  URL.revokeObjectURL(url)
}
