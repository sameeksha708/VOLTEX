import { useEffect, useRef } from 'react'
import { useLabStore } from '../store/useLabStore'

export function useHarvestSensors() {
  const ingestMotion = useLabStore((s) => s.ingestMotion)
  const setMotionAvailable = useLabStore((s) => s.setMotionAvailable)
  const setTempSensorAvailable = useLabStore((s) => s.setTempSensorAvailable)
  const setTemperatureC = useLabStore((s) => s.setTemperatureC)
  const registerTap = useLabStore((s) => s.registerTap)
  const lastAcc = useRef({ x: 0, y: 0, z: 0 })
  const lastMag = useRef(9.81)

  useEffect(() => {
    let motionHandler: ((e: DeviceMotionEvent) => void) | null = null

    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity
      if (!a) return
      const x = a.x ?? 0
      const y = a.y ?? 0
      const z = a.z ?? 0
      const mag = Math.hypot(x, y, z)
      const jerk = Math.abs(mag - lastMag.current)
      const dx = x - lastAcc.current.x
      const dy = y - lastAcc.current.y
      const dz = z - lastAcc.current.z
      const delta = Math.hypot(dx, dy, dz)

      lastAcc.current = { x, y, z }
      lastMag.current = mag

      const shake = Math.min(1, (jerk + delta * 0.35) / 14)
      const vibration = Math.min(1, jerk / 8)
      ingestMotion(shake, vibration)
    }

    const attachMotion = () => {
      motionHandler = onMotion
      window.addEventListener('devicemotion', onMotion)
      setMotionAvailable(true)
    }

    const tryMotion = async () => {
      const req = (DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> })
        .requestPermission
      if (typeof req === 'function') {
        try {
          const result = await req()
          if (result === 'granted') attachMotion()
        } catch {
          /* user denied */
        }
      } else if ('DeviceMotionEvent' in window) {
        attachMotion()
      }
    }

    tryMotion()

    const onTap = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('.lab-panel, .lab-header, .lab-overlay footer')) return
      registerTap()
    }

    window.addEventListener('pointerdown', onTap)

    type TempSensor = {
      onreading: (() => void) | null
      temperature: number | null
      start: () => void
      stop: () => void
    }

    let tempSensor: TempSensor | null = null

    const AmbientTemp = (
      window as unknown as { AmbientTemperatureSensor?: new () => TempSensor }
    ).AmbientTemperatureSensor

    if (AmbientTemp) {
      try {
        tempSensor = new AmbientTemp()
        tempSensor.onreading = () => {
          if (tempSensor?.temperature != null) setTemperatureC(tempSensor.temperature)
        }
        tempSensor.start()
        setTempSensorAvailable(true)
      } catch {
        /* unsupported */
      }
    }

    return () => {
      if (motionHandler) window.removeEventListener('devicemotion', motionHandler)
      window.removeEventListener('pointerdown', onTap)
      tempSensor?.stop()
    }
  }, [ingestMotion, registerTap, setMotionAvailable, setTempSensorAvailable, setTemperatureC])
}

export async function requestMotionPermission(): Promise<boolean> {
  const req = (DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> })
    .requestPermission
  if (typeof req !== 'function') return 'DeviceMotionEvent' in window
  try {
    return (await req()) === 'granted'
  } catch {
    return false
  }
}
