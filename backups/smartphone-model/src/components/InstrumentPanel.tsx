import { useLabStore } from '../store/useLabStore'
import { requestMotionPermission } from '../hooks/useHarvestSensors'

const SOURCE_LABEL: Record<string, string> = {
  shake: 'Shake / motion',
  tap: 'Tap / touch',
  vibration: 'Ambient vibration',
  temperature: 'Thermal gradient',
}

export function InstrumentPanel() {
  const shake = useLabStore((s) => s.shake)
  const tapPulse = useLabStore((s) => s.tapPulse)
  const vibration = useLabStore((s) => s.vibration)
  const temperatureC = useLabStore((s) => s.temperatureC)
  const baselineTempC = useLabStore((s) => s.baselineTempC)
  const setTemperatureC = useLabStore((s) => s.setTemperatureC)
  const motionAvailable = useLabStore((s) => s.motionAvailable)
  const tempSensorAvailable = useLabStore((s) => s.tempSensorAvailable)
  const strain = useLabStore((s) => s.strain)
  const voltage = useLabStore((s) => s.voltage)
  const powerMw = useLabStore((s) => s.powerMw)
  const energyMuJ = useLabStore((s) => s.energyMuJ)
  const activeSource = useLabStore((s) => s.activeSource)
  const registerTap = useLabStore((s) => s.registerTap)
  const ingestMotion = useLabStore((s) => s.ingestMotion)

  const energyPct = Math.min(100, (energyMuJ / 80) * 100)
  const tempDelta = Math.abs(temperatureC - baselineTempC)

  return (
    <aside className="lab-panel" style={{ gridRow: 2 }}>
      <h2>Harvest Inputs</h2>

      <p className="panel-hint">
        Shake your phone, tap the 3D device, let it vibrate, or change temperature to harvest energy.
      </p>

      {!motionAvailable && (
        <button
          type="button"
          className="lab-btn"
          onClick={async () => {
            const ok = await requestMotionPermission()
            if (ok) window.location.reload()
          }}
        >
          Enable motion sensors
        </button>
      )}

      <h3>Input activity</h3>
      <div className="metric-grid input-bars">
        <InputBar label="Shake" value={shake} color="#00d4ff" />
        <InputBar label="Tap" value={tapPulse} color="#ffb347" />
        <InputBar label="Vibration" value={vibration} color="#39ff14" />
        <InputBar label="Δ Temp" value={Math.min(1, tempDelta / 20)} color="#ff6b9d" />
      </div>

      {!tempSensorAvailable && (
        <div className="slider-row">
          <label>
            Ambient temperature (lab sim)
            <span>{temperatureC.toFixed(0)} °C</span>
          </label>
          <input
            type="range"
            min={10}
            max={45}
            step={1}
            value={temperatureC}
            onChange={(e) => setTemperatureC(Number(e.target.value))}
          />
        </div>
      )}

      {tempSensorAvailable && (
        <div className="metric">
          <label>Device temperature</label>
          <strong>{temperatureC.toFixed(1)} °C</strong>
        </div>
      )}

      <h3>Desktop simulators</h3>
      <div className="sim-btn-row">
        <button type="button" className="lab-btn" onClick={() => ingestMotion(0.75, 0.3)}>
          Simulate shake
        </button>
        <button type="button" className="lab-btn" onClick={() => registerTap()}>
          Simulate tap
        </button>
      </div>

      <h3>Live readouts</h3>
      <div className="metric-grid">
        <div className="metric">
          <label>Active source</label>
          <strong>{activeSource ? SOURCE_LABEL[activeSource] : 'Idle'}</strong>
        </div>
        <div className="metric">
          <label>Open-circuit V</label>
          <strong>{voltage.toFixed(2)} V</strong>
        </div>
        <div className="metric">
          <label>Strain ε</label>
          <strong>{(strain * 100).toFixed(1)}%</strong>
        </div>
        <div className="metric">
          <label>Instant power</label>
          <strong className="warn">{powerMw.toFixed(2)} mW</strong>
        </div>
      </div>

      <div className="energy-bar-wrap">
        <label>Harvested energy · µJ</label>
        <div className="energy-bar">
          <div className="energy-bar-fill" style={{ width: `${energyPct}%` }} />
        </div>
        <strong style={{ fontSize: '0.85rem', color: 'var(--accent)', marginTop: 6, display: 'block' }}>
          {energyMuJ.toFixed(2)} µJ
        </strong>
      </div>
    </aside>
  )
}

function InputBar({
  label,
  value,
  color,
}: {
  label: string
  value: number
  color: string
}) {
  return (
    <div className="metric input-bar-metric">
      <label>{label}</label>
      <div className="input-bar-track">
        <div
          className="input-bar-fill"
          style={{ width: `${Math.min(100, value * 100)}%`, background: color }}
        />
      </div>
      <span className="input-bar-pct">{(value * 100).toFixed(0)}%</span>
    </div>
  )
}
