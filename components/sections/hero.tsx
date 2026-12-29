'use client'

import Image from 'next/image'
import { lazy } from 'react'
import { LazyCanvas } from '@/components/three/lazy-canvas'
import { profile } from '@/lib/content'
import { scrollToId, useCoarsePointer, useReducedMotion } from '@/lib/hooks'

const WorkstationScene = lazy(() => import('@/components/three/workstation-scene'))

function HeroFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-6 pt-20">
      <Image
        src="/images/workstation-fallback.png"
        alt="Illustration of a cream vintage computer workstation in a small orange studio"
        width={640}
        height={640}
        priority
        className="h-auto w-full max-w-md rounded-3xl"
      />
      <div className="flex flex-col items-center gap-2 text-center text-ink">
        <p className="text-4xl font-extrabold tracking-tight md:text-6xl">{profile.name}</p>
        <p className="text-pretty text-lg">{profile.tagline}</p>
        <div className="mt-2 flex gap-3">
          <button type="button" onClick={() => scrollToId('lab')} className="rounded-full bg-ink px-5 py-2.5 font-mono text-sm text-ink-foreground">
            Explore my work
          </button>
          <button type="button" onClick={() => scrollToId('contact')} className="rounded-full border border-ink px-5 py-2.5 font-mono text-sm text-ink">
            Say hello
          </button>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const reducedMotion = useReducedMotion()
  const coarse = useCoarsePointer()

  return (
    <section id="top" aria-labelledby="hero-title" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-primary">
      <div className="sr-only">
        <h1 id="hero-title">{profile.name}</h1>
        <p>{profile.tagline}</p>
        <p>{profile.roles.join(', ')}</p>
      </div>

      <LazyCanvas
        className="absolute inset-0 h-full w-full"
        rootMargin="0px"
        shadows
        camera={{ fov: 34, near: 0.1, far: 60, position: [3.9, 3.7, 7.2] }}
        fallback={<HeroFallback />}
      >
        <WorkstationScene reducedMotion={reducedMotion} interactive={!coarse} />
      </LazyCanvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 font-mono text-xs text-ink md:p-8">
        <p className="hidden max-w-56 leading-relaxed md:block">
          {coarse ? 'Tap objects in the room to travel through the archive.' : 'Drag to look around. Hover and click objects in the room to explore.'}
        </p>
        <button
          type="button"
          onClick={() => scrollToId('about')}
          className="pointer-events-auto mx-auto flex flex-col items-center gap-2 md:mx-0"
          aria-label="Scroll to the about section"
        >
          <span className="flex h-9 w-5 justify-center rounded-full border-2 border-ink pt-1.5">
            <span className="scroll-dot block h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
          <span className="tracking-widest">SCROLL</span>
        </button>
        <p className="hidden text-right leading-relaxed md:block">
          {'Vol. 01 — Est. Banasthali'}
          <br />
          {'Archive open'}
        </p>
      </div>
    </section>
  )
}
