import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, RapierRigidBody } from '@react-three/rapier'
import { Euler, Quaternion, type Mesh } from 'three'
import type * as THREE from 'three'
import { useLabStore } from '../store/useLabStore'

const RIG_Y = 1.12
const _euler = new Euler()
const _quat = new Quaternion()

/** 35 mm module on case back — piezo pads, TEG, supercap, USB‑C */
export function HarvesterCase() {
  const bodyRef = useRef<RapierRigidBody>(null)
  const piezoGlow = useRef<Mesh>(null)
  const tegGlow = useRef<Mesh>(null)
  const moduleGlow = useRef<Mesh>(null)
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
      y: RIG_Y + idle + jolt * Math.sin(t * 18),
      z: phoneTilt[1] * 0.1,
    })

    _euler.set(phoneTilt[0], t * 0.12, phoneTilt[1] + shake * 0.1)
    _quat.setFromEuler(_euler)
    body.setNextKinematicRotation({ x: _quat.x, y: _quat.y, z: _quat.z, w: _quat.w })

    const g = harvestGlow
    const kinetic =
      activeSource === 'shake' ||
      activeSource === 'tap' ||
      activeSource === 'vibration' ||
      !activeSource
    const thermal = activeSource === 'temperature'

    if (piezoGlow.current) {
      const m = piezoGlow.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = kinetic ? 0.25 + g * 1.3 : 0.15
      if (activeSource === 'tap') m.emissive.set('#ffb347')
      else if (activeSource === 'vibration') m.emissive.set('#39ff14')
      else m.emissive.set('#00d4ff')
    }
    if (tegGlow.current) {
      const m = tegGlow.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = thermal ? 0.3 + g * 1.4 : 0.12
      m.emissive.set('#ff6b9d')
    }
    if (moduleGlow.current) {
      const m = moduleGlow.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.1 + g * 0.5
    }
  })

  return (
    <group>
      <mesh position={[0, 0.4, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.6, 0.72, 0.18, 32]} />
        <meshStandardMaterial color="#141e28" metalness={0.8} roughness={0.35} />
      </mesh>

      <RigidBody
        ref={bodyRef}
        type="kinematicPosition"
        colliders="cuboid"
        position={[0, RIG_Y, 0]}
      >
        <group
          onPointerDown={(e) => {
            e.stopPropagation()
            registerTap()
          }}
        >
          {/* —— Protective case shell —— */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.5, 0.94, 0.1]} />
            <meshStandardMaterial color="#1a1a20" metalness={0.5} roughness={0.45} />
          </mesh>

          {/* Case lip / bumper */}
          <mesh position={[0, 0, 0.052]}>
            <boxGeometry args={[0.52, 0.96, 0.02]} />
            <meshStandardMaterial color="#252530" metalness={0.6} roughness={0.35} />
          </mesh>

          {/* Phone inside case (front) */}
          <mesh position={[0, 0, 0.038]}>
            <boxGeometry args={[0.4, 0.86, 0.02]} />
            <meshStandardMaterial color="#0a0a10" metalness={0.7} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[0.34, 0.74]} />
            <meshStandardMaterial
              color="#0a1628"
              emissive="#223344"
              emissiveIntensity={0.15}
              metalness={0.2}
              roughness={0.15}
            />
          </mesh>

          {/* Camera bump on case back */}
          <mesh position={[0.14, 0.34, -0.048]}>
            <boxGeometry args={[0.1, 0.1, 0.02]} />
            <meshStandardMaterial color="#2a2a35" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* —— 35×35 mm harvest module (case interior / back) —— */}
          <group position={[0, -0.12, -0.042]}>
            {/* PCB */}
            <mesh ref={moduleGlow}>
              <boxGeometry args={[0.35, 0.35, 0.025]} />
              <meshStandardMaterial
                color="#1a3d2a"
                emissive="#00d4ff"
                emissiveIntensity={0.12}
                metalness={0.4}
                roughness={0.5}
              />
            </mesh>

            {/* Piezo pads — top-left quadrant */}
            <group position={[-0.08, 0.08, 0.014]}>
              {[
                [-0.035, 0.035],
                [0.035, 0.035],
                [-0.035, -0.035],
                [0.035, -0.035],
              ].map(([px, py], i) => (
                <mesh key={i} position={[px, py, 0]}>
                  <boxGeometry args={[0.055, 0.055, 0.008]} />
                  <meshStandardMaterial color="#c9a227" metalness={0.9} roughness={0.2} />
                </mesh>
              ))}
              <mesh ref={piezoGlow} position={[0, 0, 0.005]}>
                <planeGeometry args={[0.14, 0.14]} />
                <meshStandardMaterial
                  color="#00d4ff"
                  emissive="#00d4ff"
                  emissiveIntensity={0.35}
                  transparent
                  opacity={0.55}
                />
              </mesh>
            </group>

            {/* TEG */}
            <mesh position={[-0.06, -0.05, 0.016]}>
              <boxGeometry args={[0.12, 0.1, 0.012]} />
              <meshStandardMaterial color="#8899aa" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh ref={tegGlow} position={[-0.06, -0.05, 0.02]}>
              <planeGeometry args={[0.11, 0.09]} />
              <meshStandardMaterial
                color="#ff6b9d"
                emissive="#ff6b9d"
                emissiveIntensity={0.2}
                transparent
                opacity={0.5}
              />
            </mesh>

            {/* Supercapacitor */}
            <mesh position={[0.1, 0.1, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.1, 16]} />
              <meshStandardMaterial color="#111118" metalness={0.6} roughness={0.4} />
            </mesh>
            <mesh position={[0.1, 0.14, 0.02]}>
              <boxGeometry args={[0.07, 0.02, 0.01]} />
              <meshStandardMaterial color="#333" emissive="#39ff14" emissiveIntensity={0.3} />
            </mesh>

            {/* EMS chips (abstract) */}
            <mesh position={[0.08, -0.02, 0.016]}>
              <boxGeometry args={[0.1, 0.08, 0.01]} />
              <meshStandardMaterial color="#222" metalness={0.5} roughness={0.3} />
            </mesh>

            {/* USB‑C toward phone port */}
            <mesh position={[0, -0.2, 0.01]}>
              <boxGeometry args={[0.08, 0.04, 0.02]} />
              <meshStandardMaterial color="#444" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>

          {/* Label hint — module size */}
          <mesh position={[0.28, -0.12, -0.03]} rotation={[0, -0.4, 0]}>
            <boxGeometry args={[0.002, 0.12, 0.002]} />
            <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={0.5} />
          </mesh>
        </group>
      </RigidBody>
    </group>
  )
}

export const HARVESTER_RIG_Y = RIG_Y
