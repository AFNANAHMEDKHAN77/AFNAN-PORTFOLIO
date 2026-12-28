import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Move } from 'lucide-react'
import { CanvasErrorBoundary } from '@/canvas/components/CanvasErrorBoundary'
import { KineticCore } from '@/canvas/components/KineticCore'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import './HeroScene.css'

function SceneFallback() {
  return (
    <div className="hero-scene__fallback" aria-hidden="true">
      <div className="hero-scene__fallback-ring hero-scene__fallback-ring--outer" />
      <div className="hero-scene__fallback-ring hero-scene__fallback-ring--inner" />
      <div className="hero-scene__fallback-core" />
    </div>
  )
}

export function HeroScene({ theme = 'dark' }) {
  const reducedMotion = useReducedMotion()
  const [contextLost, setContextLost] = useState(false)
  const isLight = theme === 'light'

  return (
    <div
      className="hero-scene"
      role="img"
      aria-label="Interactive 3D geometric sculpture with orbiting metallic rings"
    >
      <div className="hero-scene__glow" aria-hidden="true" />

      <CanvasErrorBoundary fallback={<SceneFallback />}>
        {contextLost ? (
          <SceneFallback />
        ) : (
          <Canvas
            dpr={[1, 2]}
            style={{ width: '100%', height: '100%' }}
            camera={{ position: [0, 0.2, 6.2], fov: 40 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              const handleLost = (event) => {
                event.preventDefault()
                setContextLost(true)
              }
              const handleRestored = () => {
                setContextLost(false)
              }
              gl.domElement.addEventListener('webglcontextlost', handleLost, false)
              gl.domElement.addEventListener(
                'webglcontextrestored',
                handleRestored,
                false,
              )
            }}
          >
            <ambientLight intensity={isLight ? 0.72 : 0.28} />
            <directionalLight
              position={[5, 6, 5]}
              intensity={isLight ? 1.55 : 1.7}
              color={isLight ? '#fff8ec' : '#f2e2c7'}
            />
            <directionalLight
              position={[-5, -3, -4]}
              intensity={isLight ? 0.85 : 0.75}
              color={isLight ? '#e4dfd7' : '#b4c2d8'}
            />
            <pointLight
              position={[0, 2.5, 3]}
              intensity={isLight ? 0.45 : 0.5}
              color={isLight ? '#d8bc90' : '#d6b98c'}
            />

            <Environment resolution={128} frames={1}>
              <Lightformer
                form="ring"
                intensity={isLight ? 1.45 : 1.6}
                position={[0, 4, 2]}
                scale={6}
                color={isLight ? '#fff9ee' : '#f4e6ce'}
              />
              <Lightformer
                form="rect"
                intensity={isLight ? 1.1 : 1.2}
                position={[-5, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
                scale={[6, 3, 1]}
                color={isLight ? '#ebe5db' : '#b8c7dc'}
              />
              <Lightformer
                form="rect"
                intensity={isLight ? 1.0 : 1.0}
                position={[5, -2, -2]}
                rotation={[0, -Math.PI / 2, 0]}
                scale={[5, 2, 1]}
                color={isLight ? '#cfa974' : '#d6b98c'}
              />
            </Environment>

            <Suspense fallback={null}>
              <KineticCore reducedMotion={reducedMotion} theme={theme} />
            </Suspense>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableDamping
              dampingFactor={0.055}
              rotateSpeed={0.52}
              autoRotate={false}
            />
          </Canvas>
        )}
      </CanvasErrorBoundary>

      <div className="hero-scene__hint" aria-hidden="true">
        <Move size={12} strokeWidth={1.75} />
        <span>Drag to orbit</span>
      </div>
    </div>
  )
}
