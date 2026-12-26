import { describe, expect, it } from 'vitest'
import { DICTIONARIES, detectLocale } from './i18n'

describe('detectLocale', () => {
  it('picks Hebrew for he and the old iw code', () => {
    expect(detectLocale(['he-IL', 'en'])).toBe('he')
    expect(detectLocale(['en-US', 'iw'])).toBe('he')
    expect(detectLocale(['en-US'])).toBe('en')
    expect(detectLocale([])).toBe('en')
  })
})

describe('dictionaries', () => {
  it('have the same keys in every language', () => {
    expect(Object.keys(DICTIONARIES.he).sort()).toEqual(Object.keys(DICTIONARIES.en).sort())
    expect(Object.keys(DICTIONARIES.he.categories).sort()).toEqual(Object.keys(DICTIONARIES.en.categories).sort())
  })
  it('handle plurals', () => {
    expect(DICTIONARIES.en.chargesToGo(1)).toBe('1 charge to go')
    expect(DICTIONARIES.he.chargesToGo(3)).toBe('עוד 3 חיובים')
    expect(DICTIONARIES.he.perCycle('monthly', 3)).toBe('/3 חודשים')
  })
})
