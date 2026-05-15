import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, RapierRigidBody } from '@react-three/rapier'
import { Euler, Quaternion, type Mesh } from 'three'
import type * as THREE from 'three'
import { useLabStore } from '../store/useLabStore'

const PHONE_Y = 1.15
const _euler = new Euler()
const _quat = new Quaternion()

export function Smartphone() {
  const bodyRef = useRef<RapierRigidBody>(null)
  const screenGlow = useRef<Mesh>(null)
  const piezoGlow = useRef<Mesh>(null)
  const phoneTilt = useLabStore((s) => s.phoneTilt)
  const harvestGlow = useLabStore((s) => s.harvestGlow)
  const activeSource = useLabStore((s) => s.activeSource)
  const shake = useLabStore((s) => s.shake)
  const tapPulse = useLabStore((s) => s.tapPulse)
  const registerTap = useLabStore((s) => s.registerTap)
  const tick = useLabStore((s) => s.tick)

  useFrame((state, dt) => {
    tick(dt)
    const body = bodyRef.current
    if (!body) return

    const t = state.clock.elapsedTime
    const idle = Math.sin(t * 1.2) * 0.008
    const jolt = shake * 0.06 + tapPulse * 0.04

    body.setNextKinematicTranslation({
      x: phoneTilt[0] * 0.15,
      y: PHONE_Y + idle + jolt * Math.sin(t * 18),
      z: phoneTilt[1] * 0.1,
    })

    _euler.set(phoneTilt[0], t * 0.15, phoneTilt[1] + shake * 0.12)
    _quat.setFromEuler(_euler)
    body.setNextKinematicRotation({ x: _quat.x, y: _quat.y, z: _quat.z, w: _quat.w })

    const glow = harvestGlow
    if (screenGlow.current) {
      const m = screenGlow.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.15 + glow * 0.9
    }
    if (piezoGlow.current) {
      const m = piezoGlow.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.2 + glow * 1.2
      const colors: Record<string, string> = {
        shake: '#00d4ff',
        tap: '#ffb347',
        vibration: '#39ff14',
        temperature: '#ff6b9d',
      }
      m.emissive.set(colors[activeSource ?? 'shake'] ?? '#00d4ff')
    }
  })

  return (
    <group>
      <mesh position={[0, 0.42, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.55, 0.65, 0.2, 32]} />
        <meshStandardMaterial color="#141e28" metalness={0.8} roughness={0.3} />
      </mesh>

      <RigidBody
        ref={bodyRef}
        type="kinematicPosition"
        colliders="cuboid"
        position={[0, PHONE_Y, 0]}
      >
        <group
          onPointerDown={(e) => {
            e.stopPropagation()
            registerTap()
          }}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.88, 0.05]} />
            <meshStandardMaterial color="#1c1c22" metalness={0.85} roughness={0.2} />
          </mesh>

          <mesh position={[0, 0, 0.028]} ref={screenGlow}>
            <planeGeometry args={[0.36, 0.76]} />
            <meshStandardMaterial
              color="#0a1628"
              emissive="#00d4ff"
              emissiveIntensity={0.2}
              metalness={0.3}
              roughness={0.1}
            />
          </mesh>

          {/* status LEDs on screen */}
          <mesh position={[-0.1, 0.28, 0.03]}>
            <circleGeometry args={[0.018, 16]} />
            <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0.1, 0.28, 0.03]}>
            <circleGeometry args={[0.018, 16]} />
            <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.8} />
          </mesh>

          <mesh position={[0, -0.08, -0.028]} ref={piezoGlow}>
            <planeGeometry args={[0.32, 0.14]} />
            <meshStandardMaterial
              color="#0d3040"
              emissive="#00d4ff"
              emissiveIntensity={0.4}
              transparent
              opacity={0.95}
            />
          </mesh>

          <mesh position={[0.12, 0.32, -0.028]}>
            <boxGeometry args={[0.08, 0.08, 0.015]} />
            <meshStandardMaterial color="#2a2a32" metalness={0.9} roughness={0.15} />
          </mesh>

          <mesh position={[0.22, 0.1, 0]}>
            <boxGeometry args={[0.02, 0.12, 0.04]} />
            <meshStandardMaterial color="#333" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      </RigidBody>
    </group>
  )
}
