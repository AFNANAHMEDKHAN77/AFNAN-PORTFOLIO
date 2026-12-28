import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function createOrbitHaloPositions(count, radius) {
  const positions = new Float32Array(count * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i += 1) {
    const y = (1 - (i / (count - 1)) * 2) * 0.72
    const ringRadius = Math.sqrt(Math.max(0.08, 1 - y * y * 0.85))
    const theta = goldenAngle * i
    const r = radius + Math.sin(i * 9.73) * 0.12

    positions[i * 3] = Math.cos(theta) * ringRadius * r
    positions[i * 3 + 1] = y * r * 0.65
    positions[i * 3 + 2] = Math.sin(theta) * ringRadius * r
  }

  return positions
}

const TICK_COUNT = 24
const TICK_RADIUS = 1.98
const CARDINAL_ANGLES = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]
const SATELLITE_ANGLES = [0.4, 2.5, 4.6]

export function KineticCore({ reducedMotion = false, theme = 'dark' }) {
  const assemblyRef = useRef(null)
  const knotGroupRef = useRef(null)
  const ringARef = useRef(null)
  const ringBRef = useRef(null)
  const ringCRef = useRef(null)
  const ticksRef = useRef(null)
  const haloRef = useRef(null)
  const impulseRef = useRef(0)
  const { viewport } = useThree()

  const isLight = theme === 'light'

  const palette = useMemo(
    () =>
      isLight
        ? {
            knot: '#b8945d',
            knotMetalness: 0.72,
            knotRoughness: 0.24,
            knotEmissive: '#4f3818',
            knotEmissiveIntensity: 0.1,
            knotWire: '#5e421c',
            knotWireOpacity: 0.22,
            innerCore: '#3c3935',
            ringA: '#7d5a2b',
            ringB: '#4f4c48',
            ringBOpacity: 0.78,
            ringC: '#8f6c3c',
            ringCOpacity: 0.48,
            ticks: '#5c4320',
            beadA: '#6c4d22',
            beadB: '#b8945d',
            halo: '#7e5c2c',
            haloOpacity: 0.48,
          }
        : {
            knot: '#1e1f28',
            knotMetalness: 0.94,
            knotRoughness: 0.16,
            knotEmissive: '#2c2214',
            knotEmissiveIntensity: 0.25,
            knotWire: '#d6b98c',
            knotWireOpacity: 0.28,
            innerCore: '#e2c493',
            ringA: '#d6b98c',
            ringB: '#a2a8b4',
            ringBOpacity: 0.72,
            ringC: '#d6b98c',
            ringCOpacity: 0.36,
            ticks: '#e0c392',
            beadA: '#e8cfa4',
            beadB: '#d6b98c',
            halo: '#e5cca3',
            haloOpacity: 0.5,
          },
    [isLight],
  )

  // Scale sculpture proportionally to narrower viewport axis so all 3 rings never clip
  const responsiveScale = useMemo(() => {
    const limitingAxis = Math.min(viewport.width, viewport.height)
    return THREE.MathUtils.clamp(limitingAxis / 5.2, 0.52, 1.0)
  }, [viewport.width, viewport.height])

  const haloGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = createOrbitHaloPositions(140, 2.08)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  // Position 24 precision horology ticks once via InstancedMesh (single draw call)
  useEffect(() => {
    if (!ticksRef.current) return
    const dummy = new THREE.Object3D()

    for (let i = 0; i < TICK_COUNT; i += 1) {
      const angle = (i / TICK_COUNT) * Math.PI * 2
      const isMajor = i % 6 === 0
      const radialOffset = TICK_RADIUS + (isMajor ? 0.015 : 0)

      dummy.position.set(
        Math.cos(angle) * radialOffset,
        Math.sin(angle) * radialOffset,
        0,
      )
      dummy.rotation.set(0, 0, angle)
      dummy.scale.set(isMajor ? 1.85 : 1, isMajor ? 1.35 : 0.9, 1)
      dummy.updateMatrix()
      ticksRef.current.setMatrixAt(i, dummy.matrix)
    }

    ticksRef.current.instanceMatrix.needsUpdate = true
  }, [])

  useEffect(() => {
    return () => {
      haloGeometry.dispose()
    }
  }, [haloGeometry])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)

    // Smooth pointer parallax on outer assembly
    if (assemblyRef.current) {
      const targetX = reducedMotion ? 0 : state.pointer.y * 0.24
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.3
      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        targetX,
        delta * 2.5,
      )
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        targetY,
        delta * 2.5,
      )
    }

    if (reducedMotion) return

    // Decay any click-triggered spin impulse smoothly back to ambient drift
    impulseRef.current = THREE.MathUtils.lerp(impulseRef.current, 0, delta * 1.8)
    const boost = 1 + impulseRef.current

    if (knotGroupRef.current) {
      knotGroupRef.current.rotation.y += delta * 0.22 * boost
      knotGroupRef.current.rotation.x += delta * 0.08 * boost
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.16 * boost
      ringARef.current.rotation.x =
        1.12 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.2 * boost
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z -= delta * 0.07 * boost
    }
    if (haloRef.current) {
      haloRef.current.rotation.y += delta * 0.055 * boost
    }
  })

  const handleClick = (event) => {
    if (reducedMotion) return
    event.stopPropagation()
    impulseRef.current = Math.min(impulseRef.current + 3.2, 6.0)
  }

  const sculpture = (
    <group ref={assemblyRef} scale={responsiveScale} onClick={handleClick}>
      {/* Central sculpted satin Torus Knot + fine geodesic wireframe overlay */}
      <group ref={knotGroupRef}>
        <mesh>
          <torusKnotGeometry args={[0.68, 0.155, 160, 24, 2, 3]} />
          <meshPhysicalMaterial
            color={palette.knot}
            metalness={palette.knotMetalness}
            roughness={palette.knotRoughness}
            emissive={palette.knotEmissive}
            emissiveIntensity={palette.knotEmissiveIntensity}
            clearcoat={0.55}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Precision architectural wireframe ribbon tracing the knot */}
        <mesh scale={1.06}>
          <torusKnotGeometry args={[0.68, 0.162, 110, 12, 2, 3]} />
          <meshBasicMaterial
            color={palette.knotWire}
            wireframe
            transparent
            opacity={palette.knotWireOpacity}
          />
        </mesh>

        {/* Tiny precision anchor gem at exact geometric center */}
        <mesh scale={0.19}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={palette.innerCore}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Ring A: Primary chamfered armillary band with 4 cardinal beads */}
      <group ref={ringARef} rotation={[1.12, 0.24, 0]}>
        <mesh>
          <torusGeometry args={[1.48, 0.02, 16, 128]} />
          <meshStandardMaterial
            color={palette.ringA}
            metalness={0.86}
            roughness={0.26}
          />
        </mesh>
        {CARDINAL_ANGLES.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, 0]}
          >
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial
              color={palette.beadA}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Ring B: Secondary tilted gimbal ring with 3 orbiting satellite nodes */}
      <group ref={ringBRef} rotation={[0.45, 0.85, 0.55]}>
        <mesh>
          <torusGeometry args={[1.76, 0.011, 12, 128]} />
          <meshStandardMaterial
            color={palette.ringB}
            metalness={0.78}
            roughness={0.32}
            transparent
            opacity={palette.ringBOpacity}
          />
        </mesh>
        {SATELLITE_ANGLES.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 1.76, Math.sin(angle) * 1.76, 0]}
          >
            <octahedronGeometry args={[0.044, 0]} />
            <meshStandardMaterial
              color={palette.beadB}
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
        ))}
      </group>

      {/* Ring C: Outer graduated meridian dial with 24 instanced tick marks */}
      <group ref={ringCRef} rotation={[0.18, -0.32, 0.12]}>
        <mesh>
          <torusGeometry args={[TICK_RADIUS, 0.006, 8, 144]} />
          <meshStandardMaterial
            color={palette.ringC}
            metalness={0.75}
            roughness={0.32}
            transparent
            opacity={palette.ringCOpacity}
          />
        </mesh>
        <instancedMesh
          ref={ticksRef}
          args={[null, null, TICK_COUNT]}
        >
          <boxGeometry args={[0.075, 0.01, 0.01]} />
          <meshStandardMaterial
            color={palette.ticks}
            metalness={0.8}
            roughness={0.28}
          />
        </instancedMesh>
      </group>

      {/* Ordered sparse equatorial micro-node halo */}
      <points ref={haloRef} geometry={haloGeometry}>
        <pointsMaterial
          color={palette.halo}
          size={0.022}
          sizeAttenuation
          transparent
          opacity={palette.haloOpacity}
          depthWrite={false}
        />
      </points>
    </group>
  )

  if (reducedMotion) {
    return sculpture
  }

  return (
    <Float speed={1.2} rotationIntensity={0.14} floatIntensity={0.26}>
      {sculpture}
    </Float>
  )
}
