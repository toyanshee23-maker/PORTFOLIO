'use client'

import { RoundedBox } from '@react-three/drei'
import { C, Mat } from './primitives'

export type ModelShape =
  | 'floppy'
  | 'cartridge'
  | 'cube'
  | 'orb'
  | 'terminal'
  | 'disc'
  | 'coins'
  | 'scale'
  | 'chart'
  | 'globe'
  | 'server'
  | 'books'

/** Low-poly, primitive-built objects so nothing depends on external model files. */
export function ExhibitModel({ shape, active }: { shape: ModelShape; active: boolean }) {
  const glow = active ? 0.55 : 0.15
  switch (shape) {
    case 'floppy':
      return (
        <group rotation={[0.15, 0, 0]}>
          <RoundedBox args={[0.9, 0.9, 0.08]} radius={0.03} castShadow>
            <Mat color={C.ink} rough={0.5} />
          </RoundedBox>
          <mesh position={[0, 0.27, 0.045]}>
            <boxGeometry args={[0.5, 0.3, 0.01]} />
            <Mat color={C.shade} rough={0.3} />
          </mesh>
          <mesh position={[0, -0.18, 0.045]}>
            <boxGeometry args={[0.66, 0.42, 0.01]} />
            <Mat color={C.paper} />
          </mesh>
          <mesh position={[0, -0.08, 0.052]}>
            <boxGeometry args={[0.5, 0.05, 0.005]} />
            <Mat color={C.orange} emissive={C.orange} emissiveIntensity={glow} />
          </mesh>
        </group>
      )
    case 'cartridge':
      return (
        <group>
          <RoundedBox args={[0.8, 1.0, 0.22]} radius={0.05} castShadow>
            <Mat color={C.cream} />
          </RoundedBox>
          <mesh position={[0, 0.12, 0.115]}>
            <boxGeometry args={[0.6, 0.5, 0.01]} />
            <Mat color={C.orange} emissive={C.orange} emissiveIntensity={glow * 0.6} />
          </mesh>
          {[-0.2, -0.07, 0.07, 0.2].map((x) => (
            <mesh key={x} position={[x, -0.36, 0.115]}>
              <boxGeometry args={[0.06, 0.16, 0.01]} />
              <Mat color={C.ink} />
            </mesh>
          ))}
        </group>
      )
    case 'cube':
      return (
        <group rotation={[0.5, 0.7, 0]}>
          <RoundedBox args={[0.7, 0.7, 0.7]} radius={0.08} castShadow>
            <Mat color={C.orange} emissive={C.orange} emissiveIntensity={glow * 0.4} />
          </RoundedBox>
          <mesh position={[0, 0, 0.36]}>
            <boxGeometry args={[0.36, 0.36, 0.01]} />
            <Mat color={C.paper} />
          </mesh>
        </group>
      )
    case 'orb':
      return (
        <group>
          <mesh castShadow>
            <icosahedronGeometry args={[0.45, 1]} />
            <meshStandardMaterial color={C.amber} roughness={0.35} flatShading emissive={C.amber} emissiveIntensity={glow * 0.6} />
          </mesh>
          <mesh rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[0.66, 0.025, 8, 48]} />
            <Mat color={C.ink} />
          </mesh>
        </group>
      )
    case 'terminal':
      return (
        <group>
          <RoundedBox args={[0.95, 0.75, 0.6]} radius={0.07} castShadow>
            <Mat color={C.cream} />
          </RoundedBox>
          <mesh position={[0, 0.03, 0.305]}>
            <planeGeometry args={[0.72, 0.5]} />
            <Mat color={C.ink} rough={0.2} emissive={C.amber} emissiveIntensity={active ? 0.25 : 0.05} />
          </mesh>
          {[0.14, 0.04, -0.06].map((y, i) => (
            <mesh key={y} position={[-0.1 + i * 0.03, y, 0.31]}>
              <planeGeometry args={[0.4 - i * 0.08, 0.04]} />
              <meshBasicMaterial color={C.amber} />
            </mesh>
          ))}
        </group>
      )
    case 'disc':
      return (
        <group rotation={[Math.PI / 2 - 0.35, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.04, 48]} />
            <Mat color={C.ink} rough={0.3} />
          </mesh>
          <mesh position={[0, 0.025, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.01, 32]} />
            <Mat color={C.orange} emissive={C.orange} emissiveIntensity={glow} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
            <Mat color={C.paper} />
          </mesh>
        </group>
      )
    case 'coins':
      return (
        <group position={[0, -0.3, 0]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[(i % 2) * 0.03, i * 0.1, 0]} castShadow>
              <cylinderGeometry args={[0.32, 0.32, 0.08, 32]} />
              <meshStandardMaterial color={C.amber} roughness={0.3} metalness={0.4} emissive={C.amber} emissiveIntensity={glow * 0.3} />
            </mesh>
          ))}
          <mesh position={[0.55, 0.02, 0.1]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.08, 32]} />
            <meshStandardMaterial color={C.orange} roughness={0.35} metalness={0.3} />
          </mesh>
        </group>
      )
    case 'scale':
      return (
        <group position={[0, -0.35, 0]}>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.3, 0.35, 0.06, 32]} />
            <Mat color={C.ink} />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.85, 12]} />
            <Mat color={C.ink} />
          </mesh>
          <mesh position={[0, 0.87, 0]} rotation={[0, 0, active ? 0.12 : 0.05]}>
            <boxGeometry args={[1.1, 0.04, 0.04]} />
            <Mat color={C.ink} />
          </mesh>
          {[-0.5, 0.5].map((x) => (
            <mesh key={x} position={[x, x < 0 ? 0.55 : 0.63, 0]}>
              <cylinderGeometry args={[0.22, 0.16, 0.05, 32]} />
              <Mat color={x < 0 ? C.orange : C.amber} emissive={C.orange} emissiveIntensity={glow * 0.3} />
            </mesh>
          ))}
        </group>
      )
    case 'chart':
      return (
        <group position={[-0.35, -0.4, 0]}>
          {[0.35, 0.55, 0.45, 0.8, 1.0].map((h, i) => (
            <mesh key={i} position={[i * 0.18, h / 2, 0]} castShadow>
              <boxGeometry args={[0.13, h, 0.13]} />
              <Mat color={i === 4 ? C.orange : C.cream} emissive={C.orange} emissiveIntensity={i === 4 ? glow * 0.6 : 0} />
            </mesh>
          ))}
          <mesh position={[0.36, 0.01, 0]}>
            <boxGeometry args={[1.0, 0.02, 0.3]} />
            <Mat color={C.ink} />
          </mesh>
        </group>
      )
    case 'globe':
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[0.42, 32, 24]} />
            <Mat color={C.orange} rough={0.5} emissive={C.orange} emissiveIntensity={glow * 0.3} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.425, 12, 8]} />
            <meshBasicMaterial color={C.paper} wireframe transparent opacity={0.5} />
          </mesh>
          <mesh rotation={[0, 0, 0.4]}>
            <torusGeometry args={[0.5, 0.02, 8, 48, Math.PI]} />
            <Mat color={C.ink} />
          </mesh>
          <mesh position={[0, -0.6, 0]}>
            <cylinderGeometry args={[0.18, 0.24, 0.08, 24]} />
            <Mat color={C.ink} />
          </mesh>
        </group>
      )
    case 'server':
      return (
        <group>
          <RoundedBox args={[0.6, 1.1, 0.55]} radius={0.04} castShadow>
            <Mat color={C.cream} />
          </RoundedBox>
          {[0.35, 0.12, -0.11, -0.34].map((y, i) => (
            <group key={y} position={[0, y, 0.28]}>
              <mesh>
                <boxGeometry args={[0.48, 0.15, 0.01]} />
                <Mat color={C.ink} />
              </mesh>
              <mesh position={[0.17, 0, 0.01]}>
                <sphereGeometry args={[0.022, 8, 8]} />
                <meshBasicMaterial color={i % 2 ? C.amber : C.orange} />
              </mesh>
            </group>
          ))}
        </group>
      )
    case 'books':
      return (
        <group position={[0, -0.4, 0]}>
          {[
            { h: 0.16, c: C.orange, r: 0.1 },
            { h: 0.14, c: C.cream, r: -0.08 },
            { h: 0.18, c: C.ink, r: 0.05 },
            { h: 0.13, c: C.amber, r: -0.12 },
          ].map((b, i, arr) => {
            const y = arr.slice(0, i).reduce((s, x) => s + x.h, 0) + b.h / 2
            return (
              <mesh key={i} position={[0, y, 0]} rotation={[0, b.r, 0]} castShadow>
                <boxGeometry args={[0.85, b.h, 0.6]} />
                <Mat color={b.c} />
              </mesh>
            )
          })}
          <mesh position={[0.1, 0.72, 0]} rotation={[0, 0.3, 0]}>
            <boxGeometry args={[0.5, 0.02, 0.38]} />
            <Mat color={C.paper} emissive={C.amber} emissiveIntensity={glow * 0.3} />
          </mesh>
        </group>
      )
  }
}
