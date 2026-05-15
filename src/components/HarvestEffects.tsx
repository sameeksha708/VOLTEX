import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { useLabStore } from '../store/useLabStore'
import { HARVESTER_RIG_Y } from './HarvesterCase'

const MODULE_Y = HARVESTER_RIG_Y - 0.12
const MODULE_Z = -0.04

export function HarvestEffects() {
  const groupRef = useRef<THREE.Group>(null)
  const harvestGlow = useLabStore((s) => s.harvestGlow)
  const activeSource = useLabStore((s) => s.activeSource)

  const sourceColor =
    activeSource === 'tap'
      ? '#ffb347'
      : activeSource === 'vibration'
        ? '#39ff14'
        : activeSource === 'temperature'
          ? '#ff6b9d'
          : '#00d4ff'

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.08
    groupRef.current.scale.setScalar(0.95 + harvestGlow * 0.2)
  })

  const piezoPt = new THREE.Vector3(-0.08, MODULE_Y + 0.08, MODULE_Z)
  const tegPt = new THREE.Vector3(-0.06, MODULE_Y - 0.05, MODULE_Z)
  const capPt = new THREE.Vector3(0.1, MODULE_Y + 0.1, MODULE_Z)

  const rays: [THREE.Vector3, THREE.Vector3][] = [
    [piezoPt, new THREE.Vector3(-0.35, MODULE_Y + 0.35, 0.2)],
    [tegPt, new THREE.Vector3(0.35, MODULE_Y - 0.2, 0.25)],
    [capPt, new THREE.Vector3(0.5, MODULE_Y + 0.45, 0.15)],
    [new THREE.Vector3(0, MODULE_Y - 0.22, MODULE_Z), new THREE.Vector3(0, MODULE_Y - 0.55, 0.2)],
  ]

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {rays.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={i === 1 && activeSource === 'temperature' ? '#ff6b9d' : sourceColor}
          lineWidth={1.5}
          transparent
          opacity={0.2 + harvestGlow * 0.5}
          dashed
          dashSize={0.05}
          gapSize={0.04}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <EnergyRing key={i} index={i} color={sourceColor} />
      ))}
    </group>
  )
}

function EnergyRing({ index, color }: { index: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  const harvestGlow = useLabStore((s) => s.harvestGlow)

  useFrame((state) => {
    if (!ref.current) return
    const phase = (state.clock.elapsedTime * 0.8 + index * 0.4) % 1.5
    const s = 0.35 + phase * 0.7
    ref.current.scale.set(s, s, s)
    const mat = ref.current.material as THREE.MeshStandardMaterial
    mat.opacity = (1 - phase / 1.5) * 0.35 * harvestGlow
  })

  return (
    <mesh
      ref={ref}
      position={[0, MODULE_Y, MODULE_Z]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[0.2, 0.26, 40]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.9}
        transparent
        opacity={0.2}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
