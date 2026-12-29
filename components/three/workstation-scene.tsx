'use client'

import { Html, PresentationControls, RoundedBox } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Object3D, Vector3, type InstancedMesh, type MeshStandardMaterial } from 'three'
import { profile } from '@/lib/content'
import { scrollToId } from '@/lib/hooks'
import { C, Hotspot, Mat } from './primitives'

const lookTarget = new Vector3()
const camGoal = new Vector3()

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, size, pointer } = useThree()
  const narrow = size.width / size.height < 0.9

  const base = useMemo(
    () =>
      narrow
        ? { pos: new Vector3(0.9, 2.95, 5.6), look: new Vector3(0, 2.4, -1.4) }
        : { pos: new Vector3(3.9, 3.7, 7.2), look: new Vector3(-0.1, 2.05, -1.4) },
    [narrow],
  )

  useEffect(() => {
    camera.position.copy(base.pos)
    camera.lookAt(base.look)
  }, [camera, base])

  useFrame((_, dt) => {
    const px = reducedMotion ? 0 : pointer.x
    const py = reducedMotion ? 0 : pointer.y
    camGoal.set(base.pos.x + px * 0.45, base.pos.y + py * 0.25, base.pos.z)
    camera.position.lerp(camGoal, 1 - Math.exp(-dt * 3))
    lookTarget.copy(base.look)
    camera.lookAt(lookTarget)
  })
  return null
}

function useTypewriter(lines: string[], enabled: boolean, speed = 28) {
  const [count, setCount] = useState(enabled ? 0 : Number.POSITIVE_INFINITY)
  const total = useMemo(() => lines.reduce((n, l) => n + l.length, 0), [lines])
  useEffect(() => {
    if (!enabled) return
    let n = 0
    const id = window.setInterval(() => {
      n += 1
      setCount(n)
      if (n >= total) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [enabled, total, speed])

  let remaining = count
  return lines.map((line) => {
    const visible = line.slice(0, Math.max(0, remaining))
    remaining -= line.length
    return visible
  })
}

function ScreenContent({ reducedMotion }: { reducedMotion: boolean }) {
  const lines = useMemo(() => ['> ARCHIVE.SYS loaded', profile.name.toUpperCase(), profile.tagline, profile.roles.join(' | ')], [])
  const [boot, name, tagline, roles] = useTypewriter(lines, !reducedMotion)
  const done = roles.length === lines[3].length

  return (
    <div className="crt flex h-[384px] w-[520px] flex-col justify-between overflow-hidden rounded-[28px] p-7 font-mono">
      <div aria-hidden="true" className="flex flex-col gap-3">
        <p className="text-xs opacity-70">{boot}</p>
        <p className="font-sans text-5xl font-extrabold leading-none tracking-tight">{name}</p>
        <p className="text-sm leading-relaxed">{tagline}</p>
        <p className="text-xs leading-relaxed opacity-80">
          {roles}
          <span className="cursor-blink">{'\u2588'}</span>
        </p>
      </div>
      <div className={`relative z-10 flex gap-3 transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
        <button
          type="button"
          onClick={() => scrollToId('lab')}
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink [text-shadow:none] hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {'[ Explore my work ]'}
        </button>
        <button
          type="button"
          onClick={() => scrollToId('contact')}
          className="rounded-md border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-accent hover:text-ink hover:[text-shadow:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {'[ Say hello ]'}
        </button>
      </div>
    </div>
  )
}

function Keyboard() {
  const ref = useRef<InstancedMesh>(null)
  const cols = 13
  const rows = 4
  useEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new Object3D()
    let i = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        o.position.set(-0.6 + c * 0.1 + (r % 2) * 0.03, 0, -0.16 + r * 0.11)
        o.updateMatrix()
        mesh.setMatrixAt(i++, o.matrix)
      }
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <group position={[-0.12, 1.665, -0.98]}>
      <mesh receiveShadow position={[0, -0.03, -0.0]}>
        <boxGeometry args={[1.45, 0.04, 0.52]} />
        <Mat color={C.ink} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, cols * rows]} castShadow>
        <boxGeometry args={[0.085, 0.05, 0.09]} />
        <Mat color={C.shade} />
      </instancedMesh>
    </group>
  )
}

function Computer({ reducedMotion }: { reducedMotion: boolean }) {
  const led = useRef<MeshStandardMaterial>(null)
  useFrame(({ clock }) => {
    if (led.current) led.current.emissiveIntensity = 1.2 + Math.sin(clock.elapsedTime * 3) * 0.6
  })
  return (
    <group>
      <RoundedBox args={[2.05, 0.26, 1.4]} radius={0.08} position={[0, 1.5, -1.45]} castShadow receiveShadow>
        <Mat color={C.cream} />
      </RoundedBox>
      <Keyboard />
      <mesh position={[0.8, 1.665, -1.0]} castShadow>
        <boxGeometry args={[0.32, 0.08, 0.42]} />
        <Mat color={C.ink} />
      </mesh>
      <mesh position={[0.8, 1.71, -1.06]}>
        <boxGeometry args={[0.26, 0.01, 0.16]} />
        <Mat color={C.amber} />
      </mesh>
      <mesh position={[0, 1.74, -1.8]} castShadow>
        <boxGeometry args={[0.6, 0.22, 0.5]} />
        <Mat color={C.ink} />
      </mesh>
      <RoundedBox args={[1.72, 1.36, 1.25]} radius={0.12} position={[0, 2.5, -1.85]} castShadow receiveShadow>
        <Mat color={C.cream} />
      </RoundedBox>
      <RoundedBox args={[1.5, 1.14, 0.06]} radius={0.06} position={[-0.04, 2.5, -1.23]}>
        <Mat color={C.shade} />
      </RoundedBox>
      <mesh position={[-0.04, 2.5, -1.195]}>
        <planeGeometry args={[1.32, 0.98]} />
        <meshStandardMaterial color={C.ink} emissive={C.orange} emissiveIntensity={0.08} roughness={0.3} />
      </mesh>
      <mesh position={[0.78, 2.0, -1.22]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial ref={led} color={C.orange} emissive={C.orange} emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0.79, 2.5, -1.22]}>
        <boxGeometry args={[0.05, 0.9, 0.02]} />
        <Mat color={C.ink} />
      </mesh>
      <Html transform position={[-0.04, 2.5, -1.18]} distanceFactor={1} zIndexRange={[10, 0]}>
        <ScreenContent reducedMotion={reducedMotion} />
      </Html>
    </group>
  )
}

function Lamp() {
  const [on, setOn] = useState(true)
  return (
    <Hotspot label={on ? 'Switch lamp off' : 'Switch lamp on'} onActivate={() => setOn((v) => !v)} position={[-1.75, 1.37, -2.05]} labelOffset={1.5}>
      <mesh castShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.06, 24]} />
        <Mat color={C.ink} />
      </mesh>
      <mesh position={[0.12, 0.45, 0.05]} rotation={[0, 0, -0.35]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.95, 8]} />
        <Mat color={C.ink} />
      </mesh>
      <mesh position={[0.42, 0.92, 0.25]} rotation={[0.6, 0, -0.9]} castShadow>
        <coneGeometry args={[0.26, 0.38, 24, 1, true]} />
        <meshStandardMaterial color={C.orange} roughness={0.6} side={2} />
      </mesh>
      <mesh position={[0.5, 0.86, 0.32]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshStandardMaterial color={C.paper} emissive={C.amber} emissiveIntensity={on ? 2.5 : 0} />
      </mesh>
      {on && <pointLight position={[0.6, 0.7, 0.5]} intensity={6} distance={4} color={C.amber} />}
    </Hotspot>
  )
}

function Room() {
  const books = useMemo(
    () =>
      [C.orange, C.ink, C.amber, C.paper, C.orange, C.shade, C.amber, C.ink].map((color, i) => ({
        color,
        h: 0.42 + ((i * 37) % 5) * 0.05,
        w: 0.1 + ((i * 13) % 3) * 0.03,
      })),
    [],
  )
  let shelfX = -1.15

  return (
    <group>
      <RoundedBox args={[9, 0.4, 7]} radius={0.15} position={[0, -0.2, 0]} receiveShadow>
        <Mat color={C.cream} />
      </RoundedBox>
      <mesh position={[0, 2.6, -3.35]} receiveShadow>
        <boxGeometry args={[9, 5.2, 0.3]} />
        <Mat color={C.wall} />
      </mesh>
      <mesh position={[-4.35, 2.6, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5.2, 7]} />
        <Mat color={C.wall} />
      </mesh>
      <mesh position={[0, 0.12, -3.18]}>
        <boxGeometry args={[9, 0.24, 0.05]} />
        <Mat color={C.orange} />
      </mesh>
      <mesh position={[-4.18, 0.12, 0]}>
        <boxGeometry args={[0.05, 0.24, 7]} />
        <Mat color={C.orange} />
      </mesh>
      <mesh position={[0.3, 0.015, 0.4]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.03, 48]} />
        <Mat color={C.amber} />
      </mesh>

      {/* pendant lights */}
      {[-1.2, 1.4].map((x) => (
        <group key={x} position={[x, 0, -0.6]}>
          <mesh position={[0, 5.3, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.6, 6]} />
            <Mat color={C.ink} />
          </mesh>
          <mesh position={[0, 4.42, 0]}>
            <coneGeometry args={[0.22, 0.3, 24, 1, true]} />
            <meshStandardMaterial color={C.paper} side={2} roughness={0.5} />
          </mesh>
          <mesh position={[0, 4.3, 0]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color={C.paper} emissive={C.amber} emissiveIntensity={2} />
          </mesh>
        </group>
      ))}

      {/* desk */}
      <mesh position={[0, 1.3, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.14, 1.95]} />
        <Mat color={C.paper} />
      </mesh>
      {[
        [-2.15, -2.45],
        [-2.15, -0.75],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.62, z]} castShadow>
          <boxGeometry args={[0.12, 1.24, 0.12]} />
          <Mat color={C.shade} />
        </mesh>
      ))}
      <mesh position={[1.65, 0.62, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 1.24, 1.8]} />
        <Mat color={C.cream} />
      </mesh>
      {[0.3, 0.7, 1.05].map((y) => (
        <mesh key={y} position={[1.65, y, -0.69]}>
          <boxGeometry args={[0.5, 0.06, 0.04]} />
          <Mat color={C.orange} />
        </mesh>
      ))}

      {/* chair */}
      <group position={[0.15, 0, 0.55]} rotation={[0, -0.25, 0]}>
        <RoundedBox args={[0.9, 0.12, 0.85]} radius={0.05} position={[0, 0.82, 0]} castShadow>
          <Mat color={C.amber} />
        </RoundedBox>
        <RoundedBox args={[0.85, 0.75, 0.1]} radius={0.05} position={[0, 1.25, 0.42]} rotation={[-0.1, 0, 0]} castShadow>
          <Mat color={C.amber} />
        </RoundedBox>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 10]} />
          <Mat color={C.ink} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.05, 5]} />
          <Mat color={C.ink} />
        </mesh>
      </group>

      {/* wall shelf of books — about */}
      <Hotspot label="About me →" onActivate={() => scrollToId('about')} position={[-2.2, 3.55, -3.0]} labelOffset={0.95}>
        <mesh castShadow>
          <boxGeometry args={[2.6, 0.08, 0.45]} />
          <Mat color={C.paper} />
        </mesh>
        {books.map((b, i) => {
          const x = shelfX + b.w / 2
          shelfX += b.w + 0.02
          return (
            <mesh key={i} position={[x, 0.04 + b.h / 2, 0]} castShadow>
              <boxGeometry args={[b.w, b.h, 0.34]} />
              <Mat color={b.color} />
            </mesh>
          )
        })}
        <mesh position={[0.85, 0.11, 0]} castShadow>
          <boxGeometry args={[0.5, 0.14, 0.34]} />
          <Mat color={C.orange} />
        </mesh>
      </Hotspot>

      {/* framed panel — tech museum */}
      <Hotspot label="Tech museum →" onActivate={() => scrollToId('museum')} position={[1.9, 3.25, -3.17]} labelOffset={1.0}>
        <mesh castShadow>
          <boxGeometry args={[1.25, 1.45, 0.06]} />
          <Mat color={C.orange} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.0, 1.2, 0.02]} />
          <Mat color={C.amber} />
        </mesh>
        {[-0.3, -0.1, 0.1, 0.3].map((y) => (
          <mesh key={y} position={[0, y, 0.05]}>
            <boxGeometry args={[0.75, 0.05, 0.01]} />
            <Mat color={C.ink} />
          </mesh>
        ))}
      </Hotspot>

      {/* rack cabinet — now terminal */}
      <Hotspot label="Status terminal →" onActivate={() => scrollToId('now')} position={[-3.65, 0, 0.6]} labelOffset={2.6}>
        <RoundedBox args={[1.0, 2.2, 1.3]} radius={0.05} position={[0, 1.1, 0]} castShadow receiveShadow>
          <Mat color={C.cream} />
        </RoundedBox>
        {[0.4, 0.7, 1.0, 1.3, 1.6].map((y) => (
          <mesh key={y} position={[0.51, y, 0]}>
            <boxGeometry args={[0.02, 0.18, 1.05]} />
            <Mat color={C.shade} />
          </mesh>
        ))}
        {[-0.35, 0, 0.35].map((z) => (
          <mesh key={z} position={[0.53, 1.9, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <Mat color={C.orange} />
          </mesh>
        ))}
      </Hotspot>
    </group>
  )
}

function DeskObjects() {
  return (
    <group>
      <Hotspot label="Project lab →" onActivate={() => scrollToId('lab')} position={[1.42, 1.38, -0.98]} labelOffset={0.5}>
        {[C.ink, C.orange, C.amber].map((color, i) => (
          <group key={color} position={[0, i * 0.04, 0]} rotation={[0, i * 0.25 - 0.2, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.36, 0.035, 0.38]} />
              <Mat color={color} />
            </mesh>
            <mesh position={[0, 0.019, -0.11]}>
              <boxGeometry args={[0.2, 0.004, 0.12]} />
              <meshStandardMaterial color="#b9b2a6" metalness={0.6} roughness={0.35} />
            </mesh>
          </group>
        ))}
      </Hotspot>

      <Hotspot label="The Learning Loop →" onActivate={() => scrollToId('writing')} position={[-1.55, 1.38, -0.95]} labelOffset={0.55}>
        {[C.paper, C.orange, C.paper].map((color, i) => (
          <mesh key={i} position={[0, i * 0.05 + 0.02, 0]} rotation={[0, i * 0.15, 0]} castShadow>
            <boxGeometry args={[0.6, 0.04, 0.42]} />
            <Mat color={color} />
          </mesh>
        ))}
      </Hotspot>

      <Hotspot label="Get in touch →" onActivate={() => scrollToId('contact')} position={[1.6, 1.38, -2.15]} labelOffset={0.55}>
        <RoundedBox args={[0.5, 0.16, 0.42]} radius={0.04} position={[0, 0.08, 0]} castShadow>
          <Mat color={C.orange} />
        </RoundedBox>
        <mesh position={[0, 0.21, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.05, 0.38, 6, 12]} />
          <Mat color={C.ink} />
        </mesh>
        <mesh position={[0, 0.17, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.08, 0.015, 8, 20]} />
          <Mat color={C.paper} />
        </mesh>
      </Hotspot>

      <group position={[2.0, 1.37, -1.15]}>
        <mesh position={[0, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.11, 0.26, 20]} />
          <Mat color={C.paper} />
        </mesh>
        <mesh position={[0.13, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.06, 0.018, 8, 16, Math.PI]} />
          <Mat color={C.paper} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.01, 20]} />
          <Mat color={C.ink} />
        </mesh>
      </group>
    </group>
  )
}

export default function WorkstationScene({ reducedMotion, interactive }: { reducedMotion: boolean; interactive: boolean }) {
  return (
    <>
      <CameraRig reducedMotion={reducedMotion} />
      <ambientLight intensity={0.9} color="#fff1dc" />
      <hemisphereLight args={['#fff3df', '#e8692c', 0.6]} />
      <directionalLight
        position={[5, 9, 6]}
        intensity={1.9}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />
      <PresentationControls
        enabled={interactive}
        global={false}
        cursor
        snap
        speed={1.2}
        polar={[-0.08, 0.12]}
        azimuth={[-0.5, 0.35]}
      >
        <group position={[0, -0.4, 0]}>
          <Room />
          <Computer reducedMotion={reducedMotion} />
          <Lamp />
          <DeskObjects />
        </group>
      </PresentationControls>
    </>
  )
}
