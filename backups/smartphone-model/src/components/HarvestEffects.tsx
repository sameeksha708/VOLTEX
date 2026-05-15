import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { useLabStore } from '../store/useLabStore'

const PHONE_Y = 1.15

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
    groupRef.current.rotation.y = t * 0.5
    groupRef.current.scale.setScalar(0.9 + harvestGlow * 0.25)
  })

  const rays: [THREE.Vector3, THREE.Vector3][] = [
    [new THREE.Vector3(-0.25, PHONE_Y, 0.1), new THREE.Vector3(-0.6, PHONE_Y + 0.5, 0.3)],
    [new THREE.Vector3(0.25, PHONE_Y, 0.1), new THREE.Vector3(0.6, PHONE_Y + 0.5, 0.3)],
    [new THREE.Vector3(0, PHONE_Y - 0.35, 0.1), new THREE.Vector3(0, PHONE_Y - 0.7, 0.35)],
  ]

  return (
    <group ref={groupRef}>
      {rays.map((points, i) => (
        <Line
          key={i}
          points={points}
          color={sourceColor}
          lineWidth={1.5}
          transparent
          opacity={0.25 + harvestGlow * 0.55}
          dashed
          dashSize={0.06}
          gapSize={0.05}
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
    const s = 0.4 + phase * 0.9
    ref.current.scale.set(s, s, s)
    const mat = ref.current.material as THREE.MeshStandardMaterial
    mat.opacity = (1 - phase / 1.5) * 0.35 * harvestGlow
  })

  return (
    <mesh ref={ref} position={[0, PHONE_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.28, 0.34, 40]} />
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
