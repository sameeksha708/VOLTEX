import { useState } from 'react'
import { Scene } from './components/Scene'
import { InstrumentPanel } from './components/InstrumentPanel'
import { LiveGraphs } from './components/LiveGraphs'
import { HowItWorks } from './components/HowItWorks'
import { useHarvestSensors } from './hooks/useHarvestSensors'

type View = 'lab' | 'how'

export default function App() {
  const [view, setView] = useState<View>('lab')
  useHarvestSensors()

  return (
    <div className={`lab-shell ${view === 'how' ? 'lab-shell--how' : ''}`}>
      {view === 'lab' && <Scene />}

      <div className={view === 'lab' ? 'lab-overlay' : 'how-overlay'}>
        <header className="lab-header lab-panel title-block">
          <h1>Piezo Harvest</h1>
          <p className="title-plain">
            A phone case module harvests movement and heat — then stores and manages that energy.
          </p>
          <p className="title-tech">
            Research prototype · 35×35 mm passive harvester · interactive physics lab
          </p>

          <nav className="view-tabs" aria-label="Main sections">
            <button
              type="button"
              className={`view-tab ${view === 'lab' ? 'active' : ''}`}
              onClick={() => setView('lab')}
            >
              Live lab
            </button>
            <button
              type="button"
              className={`view-tab ${view === 'how' ? 'active' : ''}`}
              onClick={() => setView('how')}
            >
              How it works
            </button>
          </nav>
        </header>

        {view === 'lab' ? (
          <>
            <InstrumentPanel />
            <LiveGraphs />
            <footer className="lab-panel status-strip" style={{ gridColumn: '1 / -1', gridRow: 3 }}>
              <span className="status-dot" />
              <span className="status-plain">Shake · tap · heat the case → watch energy rise</span>
              <span className="status-sep">·</span>
              <span className="status-tech">Piezo + TEG module in case · see How it works</span>
            </footer>
          </>
        ) : (
          <HowItWorks />
        )}
      </div>
    </div>
  )
}
