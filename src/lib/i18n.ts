import { createContext, useContext } from 'react'
import type { Category, Currency, Cycle, Status } from './types'

export type Locale = 'en' | 'he'

const en = {
  intl: 'en',
  dir: 'ltr' as 'ltr' | 'rtl',
  settings: 'Settings',
  addSubscription: '+ Add subscription',
  emptyTitle: 'Where does your money drip?',
  emptyBody:
    'Add your subscriptions and Drip shows what each one costs and the day it takes money. Everything stays on this device.',
  emptyCta: 'Add your first subscription',
  trySample: 'Try it with sample subscriptions',
  newSubscription: 'New subscription',
  editSubscription: (name: string) => `Edit ${name}`,
  add: 'Add',
  save: 'Save',
  cancel: 'Cancel',
  done: 'Done',
  tabList: 'List',
  tabCalendar: 'Calendar',
  name: 'Name',
  namePlaceholder: 'Netflix, Spotify, Claude…',
  price: 'Price',
  currency: 'Currency',
  every: 'Every',
  billingCycle: 'Billing cycle',
  cycleUnit: (cycle: Cycle, n: number) =>
    ({ weekly: ['week', 'weeks'], monthly: ['month', 'months'], yearly: ['year', 'years'] })[cycle][n > 1 ? 1 : 0],
  perCycle: (cycle: Cycle, n: number) => {
    const short = { weekly: 'wk', monthly: 'mo', yearly: 'yr' }[cycle]
    return n > 1 ? `/${n} ${short}` : `/${short}`
  },
  firstCharge: 'First charge',
  firstChargeHint: 'Any past charge works: Drip counts the next ones from it.',
  category: 'Category',
  note: 'Note (optional)',
  notePlaceholder: 'Family plan, paid with Visa…',
  status: 'Status',
  statuses: { active: 'Active', paused: 'Paused', cancelled: 'Cancelled' } as Record<Status, string>,
  deleteSubscription: 'Delete subscription',
  deleteConfirm: 'Click again to delete',
  perMonth: 'Per month',
  perYear: 'Per year',
  leftThisMonth: 'Left this month',
  activeCount: (n: number) => `${n} active ${n === 1 ? 'subscription' : 'subscriptions'}`,
  atTodaysPrices: "at today's prices",
  nothingDue: 'nothing else due',
  chargesToGo: (n: number) => `${n} ${n === 1 ? 'charge' : 'charges'} to go`,
  inCharges: (amount: string) => `${amount} in charges`,
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  language: 'Language',
  showTotalsIn: 'Show totals in',
  currencyNames: { ILS: '₪ Israeli shekel', USD: '$ US dollar', EUR: '€ Euro' } as Record<Currency, string>,
  exchangeRates: 'Exchange rates',
  ratesFrom: (date: string) => `From the European Central Bank, published ${date}.`,
  ratesBuiltIn: 'Built-in estimates. Live rates load when you are online.',
  backup: 'Backup',
  backupHint: 'Your subscriptions live only in this browser. Save a backup file to keep them safe or move them to another device.',
  saveBackup: 'Save backup file',
  loadBackup: 'Load backup file',
  confirmRestore: (n: number) => `Replace everything here with the ${n} subscriptions in this backup?`,
  restored: (n: number) => `Restored ${n} ${n === 1 ? 'subscription' : 'subscriptions'}.`,
  notABackup: "This file isn't a Drip backup.",
  categories: {
    streaming: 'Streaming',
    music: 'Music',
    software: 'Software',
    ai: 'AI tools',
    cloud: 'Cloud & storage',
    gaming: 'Gaming',
    news: 'News & reading',
    fitness: 'Fitness',
    phone: 'Phone & internet',
    other: 'Other',
  } as Record<Category, string>,
}

export type Dictionary = typeof en

const he: Dictionary = {
  intl: 'he-IL',
  dir: 'rtl',
  settings: 'הגדרות',
  addSubscription: '+ מנוי חדש',
  emptyTitle: 'לאן הכסף שלך מטפטף?',
  emptyBody: 'הוסיפו את המנויים שלכם, ו-Drip יראה כמה כל אחד עולה ובאיזה יום הוא יורד. הכול נשמר רק במכשיר הזה.',
  emptyCta: 'הוספת המנוי הראשון',
  trySample: 'לנסות עם מנויים לדוגמה',
  newSubscription: 'מנוי חדש',
  editSubscription: (name) => `עריכת ${name}`,
  add: 'הוספה',
  save: 'שמירה',
  cancel: 'ביטול',
  done: 'סיום',
  tabList: 'רשימה',
  tabCalendar: 'לוח שנה',
  name: 'שם',
  namePlaceholder: 'נטפליקס, ספוטיפיי, Claude…',
  price: 'מחיר',
  currency: 'מטבע',
  every: 'כל',
  billingCycle: 'מחזור חיוב',
  cycleUnit: (cycle, n) =>
    ({ weekly: ['שבוע', 'שבועות'], monthly: ['חודש', 'חודשים'], yearly: ['שנה', 'שנים'] })[cycle][n > 1 ? 1 : 0],
  perCycle: (cycle, n) => {
    const [one, many] = { weekly: ['שבוע', 'שבועות'], monthly: ['חודש', 'חודשים'], yearly: ['שנה', 'שנים'] }[cycle]
    return n > 1 ? `/${n} ${many}` : `/${one}`
  },
  firstCharge: 'חיוב ראשון',
  firstChargeHint: 'אפשר לבחור כל חיוב שכבר עבר: Drip יחשב ממנו את הבאים.',
  category: 'קטגוריה',
  note: 'הערה (לא חובה)',
  notePlaceholder: 'מנוי משפחתי, משולם בוויזה…',
  status: 'סטטוס',
  statuses: { active: 'פעיל', paused: 'מושהה', cancelled: 'בוטל' },
  deleteSubscription: 'מחיקת המנוי',
  deleteConfirm: 'לחצו שוב כדי למחוק',
  perMonth: 'בחודש',
  perYear: 'בשנה',
  leftThisMonth: 'נשאר החודש',
  activeCount: (n) => (n === 1 ? 'מנוי פעיל אחד' : `${n} מנויים פעילים`),
  atTodaysPrices: 'לפי המחירים של היום',
  nothingDue: 'אין עוד חיובים',
  chargesToGo: (n) => (n === 1 ? 'עוד חיוב אחד' : `עוד ${n} חיובים`),
  inCharges: (amount) => `${amount} בחיובים`,
  previousMonth: 'החודש הקודם',
  nextMonth: 'החודש הבא',
  language: 'שפה',
  showTotalsIn: 'הצגת הסכומים ב',
  currencyNames: { ILS: '₪ שקל חדש', USD: '$ דולר אמריקאי', EUR: '€ אירו' },
  exchangeRates: 'שערי חליפין',
  ratesFrom: (date) => `מהבנק המרכזי האירופי, פורסם ב-${date}.`,
  ratesBuiltIn: 'הערכות מובנות. השערים העדכניים נטענים כשיש חיבור לאינטרנט.',
  backup: 'גיבוי',
  backupHint: 'המנויים שלכם נשמרים רק בדפדפן הזה. שמרו קובץ גיבוי כדי לא לאבד אותם או כדי להעביר אותם למכשיר אחר.',
  saveBackup: 'שמירת קובץ גיבוי',
  loadBackup: 'טעינת קובץ גיבוי',
  confirmRestore: (n) => `להחליף את כל מה שיש כאן ב-${n} המנויים שבגיבוי?`,
  restored: (n) => (n === 1 ? 'מנוי אחד שוחזר.' : `${n} מנויים שוחזרו.`),
  notABackup: 'הקובץ הזה הוא לא גיבוי של Drip.',
  categories: {
    streaming: 'סטרימינג',
    music: 'מוזיקה',
    software: 'תוכנה',
    ai: 'כלי AI',
    cloud: 'ענן ואחסון',
    gaming: 'גיימינג',
    news: 'חדשות וקריאה',
    fitness: 'כושר',
    phone: 'טלפון ואינטרנט',
    other: 'אחר',
  },
}

export const DICTIONARIES: Record<Locale, Dictionary> = { en, he }

export function detectLocale(languages: readonly string[] = navigator.languages ?? []): Locale {
  return languages.some((l) => l.toLowerCase().startsWith('he') || l.toLowerCase().startsWith('iw')) ? 'he' : 'en'
}

export const I18nContext = createContext<Dictionary>(en)

export function useT(): Dictionary {
  return useContext(I18nContext)
}
