import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function createFibonacciSpherePositions(count, radius) {
  const positions = new Float32Array(count * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    const radialJitter = radius + Math.sin(i * 12.9898) * 0.08

    positions[i * 3] = Math.cos(theta) * ringRadius * radialJitter
    positions[i * 3 + 1] = y * radialJitter
    positions[i * 3 + 2] = Math.sin(theta) * ringRadius * radialJitter
  }

  return positions
}

export function KineticCore({ reducedMotion = false, theme = 'dark' }) {
  const isLight = theme === 'light'
  const palette = useMemo(
    () =>
      isLight
        ? {
            core: '#35343c',
            coreOpacity: 0.72,
            inner: '#c19552',
            innerEmissive: '#6e4e21',
            innerEmissiveIntensity: 0.22,
            cage: '#8c6835',
            cageOpacity: 0.36,
            ringA: '#8c6835',
            ringB: '#5c606d',
            ringBOpacity: 0.72,
            nodes: '#7a5a2c',
            nodesOpacity: 0.62,
          }
        : {
            core: '#17171f',
            coreOpacity: 0.68,
            inner: '#e0c392',
            innerEmissive: '#4a3720',
            innerEmissiveIntensity: 0.42,
            cage: '#d6b98c',
            cageOpacity: 0.22,
            ringA: '#d6b98c',
            ringB: '#8f94a0',
            ringBOpacity: 0.68,
            nodes: '#e4cfa9',
            nodesOpacity: 0.55,
          },
    [isLight],
  )
  const assemblyRef = useRef(null)
  const coreRef = useRef(null)
  const innerRef = useRef(null)
  const cageRef = useRef(null)
  const ringARef = useRef(null)
  const ringBRef = useRef(null)
  const nodesRef = useRef(null)
  const { viewport } = useThree()

  // Scale sculpture proportionally to the narrower viewport axis so orbital rings never clip even while orbiting
  const responsiveScale = useMemo(() => {
    const limitingAxis = Math.min(viewport.width, viewport.height)
    return THREE.MathUtils.clamp(limitingAxis / 5.15, 0.54, 1.0)
  }, [viewport.width, viewport.height])

  const nodeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = createFibonacciSpherePositions(120, 2.02)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  useEffect(() => {
    return () => {
      nodeGeometry.dispose()
    }
  }, [nodeGeometry])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)

    if (assemblyRef.current) {
      const targetX = reducedMotion ? 0 : state.pointer.y * 0.22
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.28
      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        targetX,
        delta * 2.4,
      )
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        targetY,
        delta * 2.4,
      )
    }

    if (reducedMotion) return

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.14
      coreRef.current.rotation.x += delta * 0.07
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.24
      innerRef.current.rotation.x += delta * 0.12
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.11
      cageRef.current.rotation.z += delta * 0.05
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.16
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.12
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.045
      nodesRef.current.rotation.x -= delta * 0.02
    }
  })

  const sculpture = (
    <group ref={assemblyRef} scale={responsiveScale}>
      {/* Faceted smoked sculptural outer core */}
      <mesh ref={coreRef} renderOrder={2}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial
          color={palette.core}
          metalness={isLight ? 0.62 : 0.78}
          roughness={isLight ? 0.3 : 0.22}
          transparent
          opacity={palette.coreOpacity}
          depthWrite={false}
          flatShading
        />
      </mesh>

      {/* Brushed champagne/bronze inner octahedron visible through facets */}
      <mesh
        ref={innerRef}
        scale={0.54}
        rotation={[Math.PI / 4, Math.PI / 4, 0]}
        renderOrder={1}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={palette.inner}
          metalness={0.9}
          roughness={0.2}
          emissive={palette.innerEmissive}
          emissiveIntensity={palette.innerEmissiveIntensity}
        />
      </mesh>

      {/* Geodesic architectural wireframe shell */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial
          color={palette.cage}
          wireframe
          transparent
          opacity={palette.cageOpacity}
        />
      </mesh>

      {/* Primary brushed orbital ring */}
      <mesh ref={ringARef} rotation={[1.18, 0.25, 0]}>
        <torusGeometry args={[1.68, 0.012, 16, 128]} />
        <meshStandardMaterial
          color={palette.ringA}
          metalness={0.92}
          roughness={0.24}
        />
      </mesh>

      {/* Secondary titanium/graphite orbital ring */}
      <mesh ref={ringBRef} rotation={[0.52, 0.9, 0.65]}>
        <torusGeometry args={[1.9, 0.008, 16, 128]} />
        <meshStandardMaterial
          color={palette.ringB}
          metalness={0.85}
          roughness={0.34}
          transparent
          opacity={palette.ringBOpacity}
        />
      </mesh>

      {/* Sparse ordered Fibonacci point halo */}
      <points ref={nodesRef} geometry={nodeGeometry}>
        <pointsMaterial
          color={palette.nodes}
          size={0.026}
          sizeAttenuation
          transparent
          opacity={palette.nodesOpacity}
          depthWrite={false}
        />
      </points>
    </group>
  )

  if (reducedMotion) {
    return sculpture
  }

  return (
    <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.32}>
      {sculpture}
    </Float>
  )
}
