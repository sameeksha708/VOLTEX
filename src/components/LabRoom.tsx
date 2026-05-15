import { RigidBody } from '@react-three/rapier'

export function LabRoom() {
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow position={[0, -0.05, 0]}>
          <boxGeometry args={[8, 0.1, 8]} />
          <meshStandardMaterial color="#0a1520" metalness={0.6} roughness={0.35} />
        </mesh>
      </RigidBody>

      <mesh position={[-3.2, 1.5, -2.8]}>
        <boxGeometry args={[0.08, 3, 4]} />
        <meshStandardMaterial color="#0d1f2e" emissive="#001a28" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[3.2, 1.5, -2.8]}>
        <boxGeometry args={[0.08, 3, 4]} />
        <meshStandardMaterial color="#0d1f2e" emissive="#001a28" emissiveIntensity={0.3} />
      </mesh>

      {/* floating lab frame */}
      <mesh position={[0, 2.8, 0]}>
        <torusGeometry args={[2.4, 0.03, 8, 48]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  )
}
