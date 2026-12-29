'use client'

import { ContactShadows, Float, RoundedBox } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { C, Hotspot, Mat } from './primitives'

export default function PhoneScene({ onCall, reducedMotion }: { onCall: () => void; reducedMotion: boolean }) {
  const rig = useRef<Group>(null)
  const dial = useRef<Group>(null)
  const pointer = useThree((s) => s.pointer)

  useFrame((_, dt) => {
    if (reducedMotion) return
    if (rig.current) {
      rig.current.rotation.y += (pointer.x * 0.5 - 0.4 - rig.current.rotation.y) * Math.min(1, dt * 3)
      rig.current.rotation.x += (-pointer.y * 0.15 - rig.current.rotation.x) * Math.min(1, dt * 3)
    }
    if (dial.current) dial.current.rotation.z += dt * 0.3
  })

  return (
    <>
      <ambientLight intensity={0.9} color={C.paper} />
      <directionalLight position={[3, 6, 4]} intensity={2.4} color="#fff1dc" />
      <pointLight position={[-3, 2, 3]} intensity={10} color={C.amber} />
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.5} rotationIntensity={0}>
        <group ref={rig} rotation={[0, -0.4, 0]}>
          {/* Body */}
          <RoundedBox args={[2.4, 1.1, 2]} radius={0.35} smoothness={6} position={[0, -0.2, 0]}>
            <Mat color={C.orange} rough={0.45} />
          </RoundedBox>
          {/* Sloped dial face */}
          <group position={[0, 0.25, 0.65]} rotation={[-0.9, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.72, 0.72, 0.08, 48]} />
              <Mat color={C.cream} />
            </mesh>
            <group ref={dial} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
              {Array.from({ length: 10 }, (_, i) => {
                const a = (i / 10) * Math.PI * 1.7 + 0.4
                return (
                  <mesh key={i} position={[Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
                    <Mat color={C.ink} />
                  </mesh>
                )
              })}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.04, 24]} />
                <Mat color={C.amber} emissive={C.amber} emissiveIntensity={0.3} />
              </mesh>
            </group>
          </group>
          {/* Cradle prongs */}
          {[-0.85, 0.85].map((x) => (
            <mesh key={x} position={[x, 0.45, -0.35]}>
              <boxGeometry args={[0.3, 0.35, 0.4]} />
              <Mat color={C.orange} rough={0.45} />
            </mesh>
          ))}
          {/* Handset — clickable */}
          <Hotspot label="Pick up — send an email" onActivate={onCall} position={[0, 0.78, -0.35]} labelOffset={0.7} lift={0.25}>
            <group>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <capsuleGeometry args={[0.16, 1.7, 8, 16]} />
                <Mat color={C.ink} rough={0.4} />
              </mesh>
              {[-1.0, 1.0].map((x) => (
                <mesh key={x} position={[x, -0.12, 0]}>
                  <sphereGeometry args={[0.3, 24, 16]} />
                  <Mat color={C.ink} rough={0.4} />
                </mesh>
              ))}
            </group>
          </Hotspot>
        </group>
      </Float>
      <ContactShadows position={[0, -0.9, 0]} opacity={0.4} scale={8} blur={2.4} far={2} color={C.ink} />
    </>
  )
}
