import { useState } from 'react'
import { DeleteButton } from './components/DeleteButton'
import { DripMascot } from './components/DripMascot'
import { Modal } from './components/Modal'
import { SubscriptionForm } from './components/SubscriptionForm'
import { SubscriptionList } from './components/SubscriptionList'
import { Summary } from './components/Summary'
import { today } from './lib/dates'
import { FALLBACK_RATES_ILS, totals } from './lib/totals'
import type { Subscription } from './lib/types'
import { useSubscriptions } from './lib/useSubscriptions'

export default function App() {
  const { subscriptions, add, update, remove } = useSubscriptions()
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<Subscription | null>(null)

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <DripMascot size={36} />
          <span className="brand-name">Drip</span>
        </div>
        <button className="btn primary" onClick={() => setAdding(true)}>
          + Add subscription
        </button>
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
            <Summary totals={totals(subscriptions, 'ILS', FALLBACK_RATES_ILS, today())} currency="ILS" />
            <SubscriptionList subscriptions={subscriptions} onSelect={setEditing} />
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
