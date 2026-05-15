import { create } from 'zustand'

export type Sample = {
  t: number
  power: number
  voltage: number
  strain: number
}

export type HarvestSource = 'shake' | 'tap' | 'vibration' | 'temperature'

const HISTORY = 80

export type LabState = {
  shake: number
  tapPulse: number
  vibration: number
  temperatureC: number
  baselineTempC: number
  motionAvailable: boolean
  tempSensorAvailable: boolean
  strain: number
  voltage: number
  powerMw: number
  energyMuJ: number
  harvestGlow: number
  activeSource: HarvestSource | null
  phoneTilt: [number, number, number]
  history: Sample[]
  registerTap: () => void
  setTemperatureC: (c: number) => void
  setMotionAvailable: (v: boolean) => void
  setTempSensorAvailable: (v: boolean) => void
  ingestMotion: (shake: number, vibration: number) => void
  tick: (dt: number) => void
}

function pushHistory(history: Sample[], sample: Sample): Sample[] {
  const next = [...history, sample]
  return next.length > HISTORY ? next.slice(-HISTORY) : next
}

function pickSource(
  shake: number,
  tapPulse: number,
  vibration: number,
  tempDelta: number,
): HarvestSource | null {
  const scores: [HarvestSource, number][] = [
    ['tap', tapPulse],
    ['shake', shake],
    ['vibration', vibration],
    ['temperature', tempDelta / 15],
  ]
  const best = scores.reduce((a, b) => (b[1] > a[1] ? b : a))
  return best[1] > 0.08 ? best[0] : null
}

export const useLabStore = create<LabState>((set, get) => ({
  shake: 0,
  tapPulse: 0,
  vibration: 0,
  temperatureC: 24,
  baselineTempC: 24,
  motionAvailable: false,
  tempSensorAvailable: false,
  strain: 0,
  voltage: 0,
  powerMw: 0,
  energyMuJ: 0,
  harvestGlow: 0,
  activeSource: null,
  phoneTilt: [0, 0, 0],
  history: [],

  registerTap: () =>
    set((s) => ({
      tapPulse: Math.min(1, s.tapPulse + 0.85),
      activeSource: 'tap',
    })),

  setTemperatureC: (temperatureC) => set({ temperatureC }),
  setMotionAvailable: (motionAvailable) => set({ motionAvailable }),
  setTempSensorAvailable: (tempSensorAvailable) => set({ tempSensorAvailable }),

  ingestMotion: (shake, vibration) =>
    set((s) => ({
      shake: Math.max(s.shake * 0.9, shake),
      vibration: Math.max(s.vibration * 0.92, vibration),
      phoneTilt: [
        Math.max(-0.35, Math.min(0.35, s.phoneTilt[0] + shake * 0.04)),
        Math.max(-0.35, Math.min(0.35, s.phoneTilt[1] + vibration * 0.03)),
        s.phoneTilt[2],
      ],
    })),

  tick: (dt) => {
    const state = get()
    const {
      shake,
      tapPulse,
      vibration,
      temperatureC,
      baselineTempC,
      energyMuJ,
      history,
      phoneTilt,
    } = state

    const decayedShake = shake * Math.pow(0.88, dt * 60)
    const decayedTap = tapPulse * Math.pow(0.82, dt * 60)
    const decayedVib = vibration * Math.pow(0.9, dt * 60)
    const tempDelta = Math.abs(temperatureC - baselineTempC)

    const shakePower = decayedShake * decayedShake * 4.2
    const tapPower = decayedTap * decayedTap * 6.5
    const vibPower = decayedVib * 3.1
    const tempPower = (tempDelta / 12) * (tempDelta / 12) * 2.8

    const powerMw = shakePower + tapPower + vibPower + tempPower
    const strain = Math.min(0.95, powerMw * 0.12 + decayedShake * 0.2)
    const voltage = strain * 8.5 + decayedTap * 1.2 + tempDelta * 0.08
    const nextEnergy = energyMuJ + powerMw * dt * 1.1
    const harvestGlow = Math.min(1, powerMw / 3.5)
    const activeSource = pickSource(decayedShake, decayedTap, decayedVib, tempDelta)

    set({
      shake: decayedShake,
      tapPulse: decayedTap,
      vibration: decayedVib,
      strain,
      voltage,
      powerMw,
      energyMuJ: nextEnergy,
      harvestGlow,
      activeSource,
      phoneTilt: [
        phoneTilt[0] * (1 - dt * 4),
        phoneTilt[1] * (1 - dt * 4),
        phoneTilt[2],
      ],
      history: pushHistory(history, {
        t: performance.now() / 1000,
        power: powerMw,
        voltage,
        strain,
      }),
    })
  },
}))
