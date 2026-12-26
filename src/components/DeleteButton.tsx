import { useEffect, useState } from 'react'
import { useT } from '../lib/i18n'

/** Asks for a second click before deleting, instead of a pop-up. */
export function DeleteButton({ onDelete }: { onDelete: () => void }) {
  const t = useT()
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 3000)
    return () => clearTimeout(timer)
  }, [armed])

  return (
    <button type="button" className="btn danger" onClick={() => (armed ? onDelete() : setArmed(true))}>
      {armed ? t.deleteConfirm : t.deleteSubscription}
    </button>
  )
}
