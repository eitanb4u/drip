import { useState, type FormEvent } from 'react'
import { today } from '../lib/dates'
import { CATEGORY_LABELS } from '../lib/labels'
import { CATEGORIES } from '../lib/storage'
import type { Category, Currency, Cycle, Status } from '../lib/types'
import type { NewSubscription } from '../lib/useSubscriptions'

type Props = {
  initial?: NewSubscription
  submitLabel: string
  onSubmit: (sub: NewSubscription) => void
  onCancel: () => void
}

export function SubscriptionForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? '')
  const [price, setPrice] = useState(initial ? String(initial.price) : '')
  const [currency, setCurrency] = useState<Currency>(initial?.currency ?? 'ILS')
  const [cycle, setCycle] = useState<Cycle>(initial?.cycle ?? 'monthly')
  const [interval, setInterval] = useState(String(initial?.interval ?? 1))
  const [startDate, setStartDate] = useState(initial?.startDate ?? today())
  const [category, setCategory] = useState<Category>(initial?.category ?? 'streaming')
  const [note, setNote] = useState(initial?.note ?? '')
  const [status, setStatus] = useState<Status>(initial?.status ?? 'active')

  const priceNumber = Number(price)
  const intervalNumber = Number(interval)
  const valid =
    name.trim() !== '' &&
    price !== '' &&
    Number.isFinite(priceNumber) &&
    priceNumber >= 0 &&
    Number.isInteger(intervalNumber) &&
    intervalNumber >= 1 &&
    startDate !== ''

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!valid) return
    onSubmit({
      name: name.trim(),
      price: priceNumber,
      currency,
      cycle,
      interval: intervalNumber,
      startDate,
      category,
      status,
      note: note.trim() || undefined,
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Netflix, Spotify, Claude…" autoFocus required />
      </label>

      <div className="row">
        <label className="field grow">
          <span>Price</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            required
          />
        </label>
        <label className="field">
          <span>Currency</span>
          <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
            <option value="ILS">₪ ILS</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
          </select>
        </label>
      </div>

      <div className="row">
        <label className="field narrow">
          <span>Every</span>
          <input type="number" min="1" step="1" value={interval} onChange={(e) => setInterval(e.target.value)} required />
        </label>
        <label className="field grow">
          <span>&nbsp;</span>
          <select value={cycle} onChange={(e) => setCycle(e.target.value as Cycle)} aria-label="Billing cycle">
            <option value="weekly">{intervalNumber > 1 ? 'weeks' : 'week'}</option>
            <option value="monthly">{intervalNumber > 1 ? 'months' : 'month'}</option>
            <option value="yearly">{intervalNumber > 1 ? 'years' : 'year'}</option>
          </select>
        </label>
      </div>

      <label className="field">
        <span>First charge</span>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
        <small className="muted">Any past charge works: Drip counts the next ones from it.</small>
      </label>

      <label className="field">
        <span>Category</span>
        <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Note (optional)</span>
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Family plan, paid with Visa…" />
      </label>

      {initial && (
        <fieldset className="field segmented">
          <legend>Status</legend>
          {(['active', 'paused', 'cancelled'] as const).map((value) => (
            <label key={value} className={status === value ? 'on' : ''}>
              <input type="radio" name="status" value={value} checked={status === value} onChange={() => setStatus(value)} />
              {{ active: 'Active', paused: 'Paused', cancelled: 'Cancelled' }[value]}
            </label>
          ))}
        </fieldset>
      )}

      <div className="actions">
        <button type="button" className="btn ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary" disabled={!valid}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
