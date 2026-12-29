'use client'

import { lazy, useState } from 'react'
import { LazyCanvas } from '@/components/three/lazy-canvas'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { techWings } from '@/lib/content'
import { useReducedMotion } from '@/lib/hooks'
import { cn } from '@/lib/utils'

const ExhibitScene = lazy(() => import('@/components/three/exhibit-scene'))

export function Museum() {
  const [wingIndex, setWingIndex] = useState(0)
  const [selected, setSelected] = useState<number>(0)
  const reducedMotion = useReducedMotion()
  const wing = techWings[wingIndex]
  const item = wing.items[selected]

  return (
    <section id="museum" aria-labelledby="museum-title" className="scroll-mt-20 bg-ink px-5 py-24 text-ink-foreground md:px-10 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-4">
          <div className="[&_p]:text-ink-foreground/70">
            <SectionLabel index="02">Museum of Tools</SectionLabel>
          </div>
          <Reveal>
            <h2 id="museum-title" className="text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
              {'The technology museum.'}
            </h2>
          </Reveal>
          <p className="max-w-xl text-pretty leading-relaxed text-ink-foreground/80">
            Every tool I work with sits on its own plinth. Pick a wing, then pick an exhibit to read how I actually use it — no percentages, just
            honest notes.
          </p>
        </div>

        <div role="tablist" aria-label="Museum wings" className="flex flex-wrap gap-2">
          {techWings.map((w, i) => (
            <button
              key={w.id}
              role="tab"
              type="button"
              aria-selected={i === wingIndex}
              aria-controls="museum-panel"
              onClick={() => {
                setWingIndex(i)
                setSelected(0)
              }}
              className={cn(
                'flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                i === wingIndex ? 'border-accent bg-accent text-ink' : 'border-ink-foreground/30 text-ink-foreground hover:border-accent',
              )}
            >
              <span className="opacity-70">{w.label}</span>
              {w.title}
            </button>
          ))}
        </div>

        <div id="museum-panel" role="tabpanel" className="grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl bg-background lg:col-span-8" aria-hidden="true">
            <LazyCanvas className="h-[340px] w-full md:h-[460px]" shadows camera={{ fov: 32, position: [0, 5, 10] }} fallback={<MuseumFallback />}>
              <ExhibitScene
                items={wing.items.map((t) => ({ key: t.name, label: t.name, shape: t.shape }))}
                selected={selected}
                onSelect={setSelected}
                cols={wing.items.length > 4 ? 3 : wing.items.length}
                reducedMotion={reducedMotion}
                variant="plinth"
              />
            </LazyCanvas>
            <p className="pointer-events-none absolute left-4 top-4 rounded-sm bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
              {`${wing.label} · ${wing.title}`}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <ul className="flex flex-col gap-1" aria-label={`${wing.title} exhibits`}>
              {wing.items.map((t, i) => (
                <li key={t.name}>
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-pressed={i === selected}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors',
                      i === selected ? 'bg-primary text-ink' : 'hover:bg-ink-foreground/10',
                    )}
                  >
                    <span className="font-semibold">{t.name}</span>
                    <span className="font-mono text-[11px] uppercase opacity-70">{`No. ${String(i + 1).padStart(2, '0')}`}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div aria-live="polite" className="crt rounded-2xl p-5 font-mono text-sm leading-relaxed">
              <p className="text-xs uppercase tracking-widest opacity-70">{'> exhibit_note'}</p>
              <p className="mt-2 text-base font-semibold">{item.name}</p>
              <p className="mt-2">{item.usage}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MuseumFallback() {
  return (
    <div className="grid h-full place-items-center p-6 text-center font-mono text-sm text-ink">
      <p className="max-w-xs leading-relaxed">The 3D exhibit hall needs WebGL. Every exhibit is still listed alongside.</p>
    </div>
  )
}
