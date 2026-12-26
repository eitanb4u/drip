type Props = { size?: number; mood?: 'happy' | 'calm' }

/** Drip, the water-drop mascot. */
export function DripMascot({ size = 48, mood = 'happy' }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="drip-mascot">
      <path d="M32 4C32 4 12 28 12 40a20 20 0 0 0 40 0C52 28 32 4 32 4Z" fill="var(--water)" />
      <path d="M22 30c-3 4-4 8-4 11" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="25" cy="40" r="3.2" fill="#fff" />
      <circle cx="39" cy="40" r="3.2" fill="#fff" />
      {mood === 'happy' ? (
        <path d="M26 48q6 5 12 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M27 49h10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  )
}
