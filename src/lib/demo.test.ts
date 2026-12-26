import { describe, expect, it } from 'vitest'
import { nextCharge } from './billing'
import { sampleSubscriptions } from './demo'
import { parseSubscription } from './storage'

describe('sampleSubscriptions', () => {
  const samples = sampleSubscriptions('2026-12-27')

  it('are all valid subscriptions', () => {
    for (const s of samples) expect(parseSubscription(s)).toEqual(s)
  })
  it('charge on the planned days around today', () => {
    const netflix = samples.find((s) => s.name === 'Netflix')!
    expect(nextCharge(netflix, '2026-12-27')).toBe('2026-12-28')
    const spotify = samples.find((s) => s.name === 'Spotify')!
    expect(nextCharge(spotify, '2026-12-27')).toBe('2027-01-02')
  })
  it('include a paused one', () => {
    expect(samples.some((s) => s.status === 'paused')).toBe(true)
  })
})
