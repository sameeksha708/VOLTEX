import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Grid, Environment } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { Suspense } from 'react'
import { HarvesterCase } from './HarvesterCase'
import { HarvestEffects } from './HarvestEffects'
import { LabRoom } from './LabRoom'

export function Scene() {
  return (
    <Canvas
      className="lab-canvas"
      shadows
      camera={{ position: [3.2, 2.1, 3.8], fov: 40 }}
      gl={{ antialias: true, toneMappingExposure: 1.1 }}
    >
      <color attach="background" args={['#03060c']} />
      <fog attach="fog" args={['#03060c', 8, 22]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[5, 8, 4]}
        intensity={1.2}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3, 4, 2]} intensity={0.6} color="#00d4ff" />
      <pointLight position={[3, 2, -2]} intensity={0.35} color="#39ff14" />

      <Stars radius={80} depth={40} count={1200} factor={2} fade speed={0.4} />
      <Grid
        infiniteGrid
        cellSize={0.5}
        sectionSize={2}
        fadeDistance={18}
        cellColor="#0a2a3a"
        sectionColor="#00d4ff"
      />

      <Suspense fallback={null}>
        <Environment preset="warehouse" />
        <Physics gravity={[0, -9.81, 0]} timeStep="vary">
          <LabRoom />
          <HarvesterCase />
          <HarvestEffects />
        </Physics>
        <OrbitControls
          enablePan
          minDistance={2}
          maxDistance={8}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 1.05, 0]}
        />
      </Suspense>
    </Canvas>
  )
}
