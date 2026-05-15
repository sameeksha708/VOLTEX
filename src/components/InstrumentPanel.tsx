import { useEffect, useState } from 'react'
import { useLabStore } from '../store/useLabStore'
import { requestMotionPermission } from '../hooks/useHarvestSensors'
import { isMobileDevice } from '../utils/isMobile'
import { DualLabel, Readout } from './DualLabel'

const SOURCE_PLAIN: Record<string, string> = {
  shake: 'Shaking the phone',
  tap: 'Tapping the screen',
  vibration: 'Phone buzzing',
  temperature: 'Heat or cold',
}

const SOURCE_TECH: Record<string, string> = {
  shake: 'Accelerometer',
  tap: 'Touch impulse',
  vibration: 'Motion jerk',
  temperature: 'Thermal Δ',
}

export function InstrumentPanel() {
  const [mobile, setMobile] = useState(false)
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

  useEffect(() => setMobile(isMobileDevice()), [])

  const energyPct = Math.min(100, (energyMuJ / 80) * 100)
  const tempDelta = Math.abs(temperatureC - baselineTempC)

  return (
    <aside className="lab-panel lab-panel--scroll" style={{ gridRow: 2 }}>
      <h2>What you can do</h2>

      <p className="panel-hint lead">
        Simulate the <strong>case module</strong>: piezo pads feel shake and tap; the TEG feels heat.
        The lab shows illustrative power — not a finished hardware measurement.
      </p>

      {mobile ? (
        <ul className="try-list">
          <li>Shake → kinetic → piezo pads</li>
          <li>Tap the 3D case → mechanical impulse</li>
          <li>Buzzing → repeated kinetic input</li>
          <li>Heat / cold → TEG (slider if no sensor)</li>
        </ul>
      ) : (
        <ul className="try-list">
          <li>Click the 3D case / module</li>
          <li>Simulate shake → piezo pads</li>
          <li>Temperature slider → TEG / thermal path</li>
        </ul>
      )}

      {!motionAvailable && mobile && (
        <button
          type="button"
          className="lab-btn"
          onClick={async () => {
            const ok = await requestMotionPermission()
            if (ok) window.location.reload()
          }}
        >
          Allow motion sensors (for shake)
        </button>
      )}

      <h3>Your actions right now</h3>
      <p className="panel-hint small">Higher bars = stronger input.</p>
      <div className="metric-grid input-bars">
        <InputBar
          plain="Shaking"
          tech="Piezo · kinetic"
          value={shake}
          color="#00d4ff"
          hint="Piezoelectric pads in the 35 mm module"
        />
        <InputBar
          plain="Tapping"
          tech="Mechanical impulse"
          value={tapPulse}
          color="#ffb347"
          hint="Knock on the case / phone"
        />
        <InputBar
          plain="Buzzing"
          tech="Kinetic · repeated"
          value={vibration}
          color="#39ff14"
          hint="Ongoing small motion"
        />
        <InputBar
          plain="Hot / cold"
          tech="TEG · thermal"
          value={Math.min(1, tempDelta / 20)}
          color="#ff6b9d"
          hint="Thermoelectric generator path"
        />
      </div>

      {!tempSensorAvailable && (
        <div className="slider-row">
          <label>
            <DualLabel plain="Room temperature" tech="Ambient °C (sim)" />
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
          <p className="panel-hint small">Slide away from 24°C to simulate warming or cooling.</p>
        </div>
      )}

      {tempSensorAvailable && (
        <Readout
          plainLabel="Phone temperature"
          techLabel="Device °C"
          value={`${temperatureC.toFixed(1)} °C`}
        />
      )}

      {!mobile && (
        <>
          <h3>Try on desktop</h3>
          <div className="sim-btn-row">
            <button type="button" className="lab-btn" onClick={() => ingestMotion(0.75, 0.3)}>
              Simulate shake
            </button>
            <button type="button" className="lab-btn" onClick={() => registerTap()}>
              Simulate tap
            </button>
          </div>
        </>
      )}

      <h3>Energy produced</h3>
      <div className="metric-grid">
        <Readout
          plainLabel="What's working"
          techLabel="Active source"
          value={activeSource ? SOURCE_PLAIN[activeSource] : 'Waiting…'}
          hint={activeSource ? SOURCE_TECH[activeSource] : undefined}
        />
        <Readout
          plainLabel="Electricity level"
          techLabel="Voltage (V)"
          value={`${voltage.toFixed(2)} V`}
          hint="How strong the harvested signal is"
        />
        <Readout
          plainLabel="Squeeze on material"
          techLabel="Strain ε"
          value={`${(strain * 100).toFixed(1)}%`}
          hint="Mechanical flex in the piezo layer"
        />
        <Readout
          plainLabel="Power right now"
          techLabel="Power (mW)"
          value={`${powerMw.toFixed(2)} mW`}
          warn
          hint="Milliwatts — very small, like a trickle"
        />
      </div>

      <div className="energy-bar-wrap">
        <label>
          <DualLabel plain="Energy collected so far" tech="Harvested · µJ" />
        </label>
        <div className="energy-bar">
          <div className="energy-bar-fill" style={{ width: `${energyPct}%` }} />
        </div>
        <strong className="energy-total">
          {energyMuJ.toFixed(2)} <span className="unit-plain">µJ</span>
          <span className="unit-hint">microjoules — tiny stored bursts</span>
        </strong>
      </div>

      <p className="panel-hint small sim-note">
        Simulated demo — numbers illustrate the idea, not a real phone battery.
      </p>
    </aside>
  )
}

function InputBar({
  plain,
  tech,
  value,
  color,
  hint,
}: {
  plain: string
  tech: string
  value: number
  color: string
  hint: string
}) {
  return (
    <div className="metric input-bar-metric" title={hint}>
      <label>
        <DualLabel plain={plain} tech={tech} />
      </label>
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
