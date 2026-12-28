import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

const TICK_COUNT = 24
const TICK_RADIUS = 1.98
const CARDINAL_ANGLES = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]
const CUBE_HALF = 0.66

// 8 vertices of the structural lattice cube
const CUBE_VERTICES = [
  [-CUBE_HALF, -CUBE_HALF, -CUBE_HALF],
  [CUBE_HALF, -CUBE_HALF, -CUBE_HALF],
  [CUBE_HALF, CUBE_HALF, -CUBE_HALF],
  [-CUBE_HALF, CUBE_HALF, -CUBE_HALF],
  [-CUBE_HALF, -CUBE_HALF, CUBE_HALF],
  [CUBE_HALF, -CUBE_HALF, CUBE_HALF],
  [CUBE_HALF, CUBE_HALF, CUBE_HALF],
  [-CUBE_HALF, CUBE_HALF, CUBE_HALF],
]

// 12 outer cube edges + 8 radial spokes to center core (single LineSegments draw call)
function createLatticeLineGeometry() {
  const edgePairs = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ]

  const positions = []

  edgePairs.forEach(([a, b]) => {
    positions.push(...CUBE_VERTICES[a], ...CUBE_VERTICES[b])
  })

  // Radial neural spokes linking each outer node to center (0, 0, 0)
  CUBE_VERTICES.forEach((vertex) => {
    positions.push(0, 0, 0, ...vertex)
  })

  // Diagonal cross-bracing on opposite planes for architectural precision
  const crossPairs = [
    [0, 2], [4, 6], [1, 7], [3, 5],
  ]
  crossPairs.forEach(([a, b]) => {
    positions.push(...CUBE_VERTICES[a], ...CUBE_VERTICES[b])
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(positions, 3),
  )
  return geometry
}

function createOrbitHaloPositions(count, radius) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2
    const layer = i % 3
    const r = radius + (layer - 1) * 0.14
    const y = Math.sin(angle * 3 + layer * 1.1) * 0.24
    positions[i * 3] = Math.cos(angle) * r
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin(angle) * r
  }
  return positions
}

export function KineticCore({ reducedMotion = false, theme = 'dark' }) {
  const assemblyRef = useRef(null)
  const coreGroupRef = useRef(null)
  const innerDiamondRef = useRef(null)
  const outerShellRef = useRef(null)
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
            diamond: '#a77e43',
            diamondEmissive: '#593d18',
            diamondEmissiveIntensity: 0.12,
            shellEdge: '#5a544c',
            shellEdgeOpacity: 0.5,
            latticeLine: '#7a592b',
            latticeLineOpacity: 0.55,
            vertexNode: '#35322e',
            ringA: '#8c6835',
            ringB: '#524e49',
            ringBOpacity: 0.78,
            ringC: '#8c6835',
            ringCOpacity: 0.45,
            ticks: '#5a411f',
            beadA: '#6f5025',
            beadB: '#a77e43',
            halo: '#7a592b',
            haloOpacity: 0.5,
          }
        : {
            diamond: '#e0c290',
            diamondEmissive: '#4d3719',
            diamondEmissiveIntensity: 0.35,
            shellEdge: '#9da4b2',
            shellEdgeOpacity: 0.42,
            latticeLine: '#d6b98c',
            latticeLineOpacity: 0.58,
            vertexNode: '#23242e',
            ringA: '#d6b98c',
            ringB: '#9fa6b4',
            ringBOpacity: 0.72,
            ringC: '#d6b98c',
            ringCOpacity: 0.36,
            ticks: '#e0c392',
            beadA: '#e8cfa4',
            beadB: '#d6b98c',
            halo: '#e5cca3',
            haloOpacity: 0.52,
          },
    [isLight],
  )

  // Scale sculpture proportionally to narrower viewport axis so all 3 rings never clip
  const responsiveScale = useMemo(() => {
    const limitingAxis = Math.min(viewport.width, viewport.height)
    return THREE.MathUtils.clamp(limitingAxis / 5.2, 0.52, 1.0)
  }, [viewport.width, viewport.height])

  const latticeGeometry = useMemo(() => createLatticeLineGeometry(), [])

  const outerEdgesGeometry = useMemo(() => {
    const octa = new THREE.OctahedronGeometry(1.16, 0)
    const edges = new THREE.EdgesGeometry(octa)
    octa.dispose()
    return edges
  }, [])

  const haloGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = createOrbitHaloPositions(96, 2.06)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  // Position 24 precision horology ticks via single InstancedMesh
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
      latticeGeometry.dispose()
      outerEdgesGeometry.dispose()
      haloGeometry.dispose()
    }
  }, [latticeGeometry, outerEdgesGeometry, haloGeometry])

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

    impulseRef.current = THREE.MathUtils.lerp(impulseRef.current, 0, delta * 1.8)
    const boost = 1 + impulseRef.current

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += delta * 0.18 * boost
      coreGroupRef.current.rotation.x += delta * 0.07 * boost
    }
    if (innerDiamondRef.current) {
      innerDiamondRef.current.rotation.y -= delta * 0.36 * boost
      innerDiamondRef.current.rotation.z += delta * 0.14 * boost
    }
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y -= delta * 0.12 * boost
      outerShellRef.current.rotation.z -= delta * 0.06 * boost
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.16 * boost
      ringARef.current.rotation.x =
        1.14 + Math.sin(state.clock.elapsedTime * 0.35) * 0.07
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.2 * boost
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z -= delta * 0.06 * boost
    }
    if (haloRef.current) {
      haloRef.current.rotation.y += delta * 0.05 * boost
    }
  })

  const handleClick = (event) => {
    if (reducedMotion) return
    event.stopPropagation()
    impulseRef.current = Math.min(impulseRef.current + 3.2, 6.0)
  }

  const sculpture = (
    <group ref={assemblyRef} scale={responsiveScale} onClick={handleClick}>
      {/* Central architectural neural-lattice cube + floating octahedron core */}
      <group ref={coreGroupRef}>
        {/* Single draw-call truss edges & radial neural spokes */}
        <lineSegments geometry={latticeGeometry}>
          <lineBasicMaterial
            color={palette.latticeLine}
            transparent
            opacity={palette.latticeLineOpacity}
          />
        </lineSegments>

        {/* 8 crisp chamfered vertex nodes */}
        {CUBE_VERTICES.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial
              color={palette.vertexNode}
              metalness={0.86}
              roughness={0.22}
            />
          </mesh>
        ))}

        {/* Inner counter-rotating precision diamond core */}
        <mesh ref={innerDiamondRef} scale={0.34}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={palette.diamond}
            metalness={0.88}
            roughness={0.2}
            emissive={palette.diamondEmissive}
            emissiveIntensity={palette.diamondEmissiveIntensity}
          />
        </mesh>
      </group>

      {/* Crisp geometric octahedron edge-cage counter-rotating outside the cube */}
      <lineSegments ref={outerShellRef} geometry={outerEdgesGeometry}>
        <lineBasicMaterial
          color={palette.shellEdge}
          transparent
          opacity={palette.shellEdgeOpacity}
        />
      </lineSegments>

      {/* Ring A: Primary chamfered armillary band with 4 cardinal anchor beads */}
      <group ref={ringARef} rotation={[1.14, 0.24, 0]}>
        <mesh>
          <torusGeometry args={[1.48, 0.018, 16, 128]} />
          <meshStandardMaterial
            color={palette.ringA}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
        {CARDINAL_ANGLES.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 1.48, Math.sin(angle) * 1.48, 0]}
          >
            <boxGeometry args={[0.085, 0.085, 0.085]} />
            <meshStandardMaterial
              color={palette.beadA}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Ring B: Secondary tilted gimbal ring with 4 crisp diamond satellites */}
      <group ref={ringBRef} rotation={[0.45, 0.85, 0.55]}>
        <mesh>
          <torusGeometry args={[1.76, 0.01, 12, 128]} />
          <meshStandardMaterial
            color={palette.ringB}
            metalness={0.78}
            roughness={0.32}
            transparent
            opacity={palette.ringBOpacity}
          />
        </mesh>
        {CARDINAL_ANGLES.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 1.76, Math.sin(angle) * 1.76, 0]}
          >
            <octahedronGeometry args={[0.045, 0]} />
            <meshStandardMaterial
              color={palette.beadB}
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
        ))}
      </group>

      {/* Ring C: Outer graduated meridian dial with 24 instanced tick marks */}
      <group ref={ringCRef} rotation={[0.16, -0.28, 0.1]}>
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
        <instancedMesh ref={ticksRef} args={[null, null, TICK_COUNT]}>
          <boxGeometry args={[0.075, 0.01, 0.01]} />
          <meshStandardMaterial
            color={palette.ticks}
            metalness={0.8}
            roughness={0.28}
          />
        </instancedMesh>
      </group>

      {/* Ordered equatorial micro-node ring */}
      <points ref={haloRef} geometry={haloGeometry}>
        <pointsMaterial
          color={palette.halo}
          size={0.024}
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
