import { Scene } from './components/Scene'
import { InstrumentPanel } from './components/InstrumentPanel'
import { LiveGraphs } from './components/LiveGraphs'
import { useHarvestSensors } from './hooks/useHarvestSensors'

export default function App() {
  useHarvestSensors()

  return (
    <div className="lab-shell">
      <Scene />

      <div className="lab-overlay">
        <header className="lab-header lab-panel title-block">
          <h1>Piezo Harvest</h1>
          <p>Smartphone energy harvester · shake · tap · vibration · temperature</p>
        </header>

        <InstrumentPanel />
        <LiveGraphs />

        <footer className="lab-panel status-strip" style={{ gridColumn: '1 / 3', gridRow: 3 }}>
          <span className="status-dot" />
          <span>TAP THE PHONE IN 3D · SHAKE ON MOBILE</span>
          <span>·</span>
          <span>PIEZO STRIP ON DEVICE BACK</span>
        </footer>
      </div>
    </div>
  )
}
