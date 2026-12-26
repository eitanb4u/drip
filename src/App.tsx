import { DripMascot } from './components/DripMascot'

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <DripMascot size={36} />
          <span className="brand-name">Drip</span>
        </div>
      </header>

      <main className="content">
        <section className="empty card">
          <DripMascot size={96} mood="calm" />
          <h1>Where does your money drip?</h1>
          <p className="muted">
            Add your subscriptions and Drip shows what each one costs and the day it takes money.
            Everything stays on this device.
          </p>
        </section>
      </main>
    </div>
  )
}
