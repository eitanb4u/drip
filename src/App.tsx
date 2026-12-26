import { useState } from 'react'
import { CalendarView } from './components/CalendarView'
import { DeleteButton } from './components/DeleteButton'
import { DripMascot } from './components/DripMascot'
import { Modal } from './components/Modal'
import { SubscriptionForm } from './components/SubscriptionForm'
import { SubscriptionList } from './components/SubscriptionList'
import { SettingsPanel } from './components/SettingsPanel'
import { Summary } from './components/Summary'
import { today } from './lib/dates'
import { useRates } from './lib/rates'
import { useSettings } from './lib/settings'
import { totals } from './lib/totals'
import type { Subscription } from './lib/types'
import { useSubscriptions } from './lib/useSubscriptions'

export default function App() {
  const { subscriptions, add, update, remove } = useSubscriptions()
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<Subscription | null>(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [view, setView] = useState<'list' | 'calendar'>('list')
  const [settings, changeSettings] = useSettings()
  const rates = useRates()
  const main = settings.mainCurrency

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <DripMascot size={36} />
          <span className="brand-name">Drip</span>
        </div>
        <div className="topbar-actions">
          <button className="btn ghost icon" onClick={() => setSettingsOpen(true)} aria-label="Settings" title="Settings">
            ⚙
          </button>
          <button className="btn primary" onClick={() => setAdding(true)}>
            + Add subscription
          </button>
        </div>
      </header>

      <main className="content">
        {subscriptions.length === 0 ? (
          <section className="empty card">
            <DripMascot size={96} mood="calm" />
            <h1>Where does your money drip?</h1>
            <p className="muted">
              Add your subscriptions and Drip shows what each one costs and the day it takes money.
              Everything stays on this device.
            </p>
            <button className="btn primary" onClick={() => setAdding(true)}>
              Add your first subscription
            </button>
          </section>
        ) : (
          <>
            <Summary totals={totals(subscriptions, main, rates.rates, today())} currency={main} />
            <div className="tabs" role="tablist">
              <button role="tab" aria-selected={view === 'list'} onClick={() => setView('list')}>
                List
              </button>
              <button role="tab" aria-selected={view === 'calendar'} onClick={() => setView('calendar')}>
                Calendar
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
        <Modal title="New subscription" onClose={() => setAdding(false)}>
          <SubscriptionForm
            submitLabel="Add"
            onCancel={() => setAdding(false)}
            onSubmit={(sub) => {
              add(sub)
              setAdding(false)
            }}
          />
        </Modal>
      )}

      {settingsOpen && (
        <Modal title="Settings" onClose={() => setSettingsOpen(false)}>
          <SettingsPanel settings={settings} onChange={changeSettings} rates={rates} onClose={() => setSettingsOpen(false)} />
        </Modal>
      )}

      {editing && (
        <Modal title={`Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <SubscriptionForm
            initial={editing}
            submitLabel="Save"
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
  )
}
