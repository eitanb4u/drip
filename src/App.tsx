import { useEffect, useState } from 'react'
import { CalendarView } from './components/CalendarView'
import { DeleteButton } from './components/DeleteButton'
import { DripMascot } from './components/DripMascot'
import { Modal } from './components/Modal'
import { SubscriptionForm } from './components/SubscriptionForm'
import { SubscriptionList } from './components/SubscriptionList'
import { SettingsPanel } from './components/SettingsPanel'
import { Summary } from './components/Summary'
import { today } from './lib/dates'
import { sampleSubscriptions } from './lib/demo'
import { DICTIONARIES, I18nContext } from './lib/i18n'
import { useRates } from './lib/rates'
import { useSettings } from './lib/settings'
import { totals } from './lib/totals'
import type { Subscription } from './lib/types'
import { useSubscriptions } from './lib/useSubscriptions'

export default function App() {
  const { subscriptions, add, update, remove, replaceAll } = useSubscriptions()
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<Subscription | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [view, setView] = useState<'list' | 'calendar'>(() =>
    new URLSearchParams(location.search).get('view') === 'calendar' ? 'calendar' : 'list',
  )
  const [settings, changeSettings] = useSettings()
  const rates = useRates()
  const main = settings.mainCurrency
  const t = DICTIONARIES[settings.language]

  // Link options: ?demo fills an empty app with sample data, ?lang=he|en picks the language.
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const lang = params.get('lang')
    if (lang === 'he' || lang === 'en') changeSettings({ language: lang })
    if (params.has('demo') && subscriptions.length === 0) replaceAll(sampleSubscriptions())
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.documentElement.lang = settings.language
    document.documentElement.dir = t.dir
  }, [settings.language, t.dir])

  return (
    <I18nContext.Provider value={t}>
      <div className="app">
        <header className="topbar">
          <div className="brand">
            <DripMascot size={36} />
            <span className="brand-name">Drip</span>
          </div>
          <div className="topbar-actions">
            <button className="btn ghost icon" onClick={() => setSettingsOpen(true)} aria-label={t.settings} title={t.settings}>
              ⚙
            </button>
            <button className="btn primary" onClick={() => setAdding(true)}>
              {t.addSubscription}
            </button>
          </div>
        </header>

        <main className="content">
          {subscriptions.length === 0 ? (
            <section className="empty card">
              <DripMascot size={96} mood="calm" />
              <h1>{t.emptyTitle}</h1>
              <p className="muted">{t.emptyBody}</p>
              <div className="row wrap center">
                <button className="btn primary" onClick={() => setAdding(true)}>
                  {t.emptyCta}
                </button>
                <button className="btn ghost" onClick={() => replaceAll(sampleSubscriptions())}>
                  {t.trySample}
                </button>
              </div>
            </section>
          ) : (
            <>
              <Summary totals={totals(subscriptions, main, rates.rates, today())} currency={main} />
              <div className="tabs" role="tablist">
                <button role="tab" aria-selected={view === 'list'} onClick={() => setView('list')}>
                  {t.tabList}
                </button>
                <button role="tab" aria-selected={view === 'calendar'} onClick={() => setView('calendar')}>
                  {t.tabCalendar}
                </button>
              </div>
              {view === 'list' ? (
                <SubscriptionList subscriptions={subscriptions} onSelect={setEditing} />
              ) : (
                <CalendarView subscriptions={subscriptions} currency={main} rates={rates.rates} onSelect={setEditing} />
              )}
            </>
          )}
        </main>

        {adding && (
          <Modal title={t.newSubscription} onClose={() => setAdding(false)}>
            <SubscriptionForm
              submitLabel={t.add}
              onCancel={() => setAdding(false)}
              onSubmit={(sub) => {
                add(sub)
                setAdding(false)
              }}
            />
          </Modal>
        )}

        {settingsOpen && (
          <Modal title={t.settings} onClose={() => setSettingsOpen(false)}>
            <SettingsPanel
              settings={settings}
              onChange={changeSettings}
              rates={rates}
              subscriptions={subscriptions}
              onRestore={replaceAll}
              onClose={() => setSettingsOpen(false)}
            />
          </Modal>
        )}

        {editing && (
          <Modal title={t.editSubscription(editing.name)} onClose={() => setEditing(null)}>
            <SubscriptionForm
              initial={editing}
              submitLabel={t.save}
              onCancel={() => setEditing(null)}
              onSubmit={(changes) => {
                update(editing.id, changes)
                setEditing(null)
              }}
            />
            <DeleteButton
              onDelete={() => {
                remove(editing.id)
                setEditing(null)
              }}
            />
          </Modal>
        )}
      </div>
    </I18nContext.Provider>
  )
}
