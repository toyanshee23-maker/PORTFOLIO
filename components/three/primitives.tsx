'use client'

import { Html, useCursor } from '@react-three/drei'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useRef, useState, type ReactNode } from 'react'
import { Vector3, type Group } from 'three'

export const C = {
  cream: '#f4e8d4',
  wall: '#efdfc4',
  paper: '#faf2e3',
  shade: '#dcc6a3',
  ink: '#2a1a10',
  orange: '#e8692c',
  amber: '#f4b43c',
}

const target = new Vector3()

type HotspotProps = {
  label: string
  onActivate: () => void
  position?: [number, number, number]
  rotation?: [number, number, number]
  labelOffset?: number
  lift?: number
  children: ReactNode
}

/** A clickable group that lifts and labels itself on hover. */
export function Hotspot({ label, onActivate, position = [0, 0, 0], rotation, labelOffset = 0.6, lift = 0.06, children }: HotspotProps) {
  const ref = useRef<Group>(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const k = 1 - Math.exp(-dt * 12)
    const s = hovered ? 1.06 : 1
    g.scale.lerp(target.set(s, s, s), k)
    g.position.y += ((hovered ? lift : 0) - g.position.y) * k
  })

  return (
    <group position={position} rotation={rotation}>
      <group
        ref={ref}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation()
          onActivate()
        }}
      >
        {children}
      </group>
      {hovered && (
        <Html center position={[0, labelOffset, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[20, 0]}>
          <span className="block whitespace-nowrap rounded-full bg-ink px-3 py-1 font-mono text-xs text-ink-foreground shadow-lg">
            {label}
          </span>
        </Html>
      )}
    </group>
  )
}

export function Mat({ color, rough = 0.75, emissive, emissiveIntensity = 0 }: { color: string; rough?: number; emissive?: string; emissiveIntensity?: number }) {
  return <meshStandardMaterial color={color} roughness={rough} metalness={0} emissive={emissive ?? '#000000'} emissiveIntensity={emissiveIntensity} />
}
