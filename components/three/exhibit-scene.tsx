'use client'

import { ContactShadows, Float, Html, RoundedBox, useCursor } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef, useState } from 'react'
import type { Group } from 'three'
import { ExhibitModel, type ModelShape } from './exhibit-models'
import { C, Mat } from './primitives'

export type ExhibitItem = { key: string; label: string; shape: ModelShape }

type ExhibitSceneProps = {
  items: ExhibitItem[]
  selected: number | null
  onSelect: (index: number) => void
  cols: number
  reducedMotion: boolean
  /** Plinth = museum pedestal, bench = lab table. */
  variant: 'plinth' | 'bench'
}

const SPACING_X = 2.1
const SPACING_Z = 2.2

function Exhibit({
  item,
  position,
  active,
  onSelect,
  reducedMotion,
  variant,
}: {
  item: ExhibitItem
  position: [number, number, number]
  active: boolean
  onSelect: () => void
  reducedMotion: boolean
  variant: 'plinth' | 'bench'
}) {
  const spin = useRef<Group>(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  useFrame((_, dt) => {
    if (!spin.current) return
    const speed = reducedMotion ? 0 : hovered || active ? 1.4 : 0.25
    spin.current.rotation.y += dt * speed
    const s = hovered || active ? 1.12 : 1
    spin.current.scale.x += (s - spin.current.scale.x) * Math.min(1, dt * 10)
    spin.current.scale.y = spin.current.scale.z = spin.current.scale.x
  })

  return (
    <group position={position}>
      {variant === 'plinth' ? (
        <mesh position={[0, -0.55, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.62, 0.7, 0.5, 40]} />
          <Mat color={active ? C.orange : C.paper} />
        </mesh>
      ) : (
        <RoundedBox args={[1.5, 0.12, 1.2]} radius={0.04} position={[0, -0.68, 0]} receiveShadow>
          <Mat color={active ? C.orange : C.paper} />
        </RoundedBox>
      )}
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0} floatIntensity={reducedMotion ? 0 : 0.6}>
        <group
          ref={spin}
          position={[0, 0.25, 0]}
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => {
            e.stopPropagation()
            onSelect()
          }}
        >
          <ExhibitModel shape={item.shape} active={active || hovered} />
          {/* Invisible hit area so thin models are still easy to click. */}
          <mesh visible={false}>
            <sphereGeometry args={[0.7, 8, 8]} />
          </mesh>
        </group>
      </Float>
      <Html center position={[0, -1.05, 0.55]} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <span
          className={`block whitespace-nowrap rounded-sm px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
            active ? 'bg-ink text-accent' : 'bg-card text-ink'
          }`}
        >
          {item.label}
        </span>
      </Html>
    </group>
  )
}

function FitCamera({ width, depth }: { width: number; depth: number }) {
  const { camera, size } = useThree()
  const aspect = size.width / size.height
  const needed = Math.max(width / aspect, depth * 1.4) * 1.15 + 3
  camera.position.set(0, needed * 0.55, needed)
  camera.lookAt(0, -0.2, 0)
  return null
}

export default function ExhibitScene({ items, selected, onSelect, cols, reducedMotion, variant }: ExhibitSceneProps) {
  const rows = Math.ceil(items.length / cols)
  const rig = useRef<Group>(null)
  const pointer = useThree((s) => s.pointer)

  useFrame((_, dt) => {
    if (!rig.current || reducedMotion) return
    rig.current.rotation.y += (pointer.x * 0.18 - rig.current.rotation.y) * Math.min(1, dt * 3)
    rig.current.rotation.x += (-pointer.y * 0.06 - rig.current.rotation.x) * Math.min(1, dt * 3)
  })

  return (
    <>
      <FitCamera width={cols * SPACING_X} depth={rows * SPACING_Z} />
      <ambientLight intensity={0.8} color={C.paper} />
      <directionalLight position={[4, 8, 5]} intensity={2.2} color="#fff1dc" castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-4, 3, 2]} intensity={14} color={C.orange} distance={14} />
      <group ref={rig}>
        {items.map((item, i) => {
          const col = i % cols
          const row = Math.floor(i / cols)
          const inRow = row === rows - 1 ? items.length - row * cols : cols
          const x = (col - (inRow - 1) / 2) * SPACING_X
          const z = (row - (rows - 1) / 2) * SPACING_Z
          return (
            <Exhibit
              key={item.key}
              item={item}
              position={[x, 0, z]}
              active={selected === i}
              onSelect={() => onSelect(i)}
              reducedMotion={reducedMotion}
              variant={variant}
            />
          )
        })}
        <ContactShadows position={[0, -0.8, 0]} opacity={0.35} scale={20} blur={2.4} far={3} color={C.ink} />
      </group>
    </>
  )
}
