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

export function KineticCore({ reducedMotion = false }) {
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
      {/* Faceted smoked-obsidian outer core */}
      <mesh ref={coreRef} renderOrder={2}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial
          color="#17171f"
          metalness={0.78}
          roughness={0.22}
          transparent
          opacity={0.68}
          depthWrite={false}
          flatShading
        />
      </mesh>

      {/* Brushed champagne inner octahedron visible through the smoked facets */}
      <mesh
        ref={innerRef}
        scale={0.54}
        rotation={[Math.PI / 4, Math.PI / 4, 0]}
        renderOrder={1}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#e0c392"
          metalness={0.92}
          roughness={0.18}
          emissive="#4a3720"
          emissiveIntensity={0.42}
        />
      </mesh>

      {/* Geodesic architectural wireframe shell */}
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial
          color="#d6b98c"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Primary brushed champagne orbital ring */}
      <mesh ref={ringARef} rotation={[1.18, 0.25, 0]}>
        <torusGeometry args={[1.68, 0.012, 16, 128]} />
        <meshStandardMaterial
          color="#d6b98c"
          metalness={0.95}
          roughness={0.24}
        />
      </mesh>

      {/* Secondary titanium orbital ring */}
      <mesh ref={ringBRef} rotation={[0.52, 0.9, 0.65]}>
        <torusGeometry args={[1.9, 0.008, 16, 128]} />
        <meshStandardMaterial
          color="#8f94a0"
          metalness={0.88}
          roughness={0.34}
          transparent
          opacity={0.68}
        />
      </mesh>

      {/* Sparse ordered Fibonacci point halo */}
      <points ref={nodesRef} geometry={nodeGeometry}>
        <pointsMaterial
          color="#e4cfa9"
          size={0.026}
          sizeAttenuation
          transparent
          opacity={0.55}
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
