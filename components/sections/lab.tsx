'use client'

import { ArrowUpRight, X } from 'lucide-react'
import { lazy, useEffect, useRef, useState } from 'react'
import { LazyCanvas } from '@/components/three/lazy-canvas'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { projects, type Project, type ProjectStatus } from '@/lib/content'
import { useReducedMotion } from '@/lib/hooks'
import { cn } from '@/lib/utils'

const ExhibitScene = lazy(() => import('@/components/three/exhibit-scene'))

const statusStyle: Record<ProjectStatus, string> = {
  Concept: 'border-ink text-ink bg-transparent',
  'In development': 'border-ink bg-accent text-ink',
  Prototype: 'border-ink bg-card text-ink',
  'Working prototype': 'border-ink bg-ink text-accent',
}

export function StatusTag({ status }: { status: ProjectStatus }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider', statusStyle[status])}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function Lab() {
  const [open, setOpen] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const reducedMotion = useReducedMotion()

  return (
    <section id="lab" aria-labelledby="lab-title" className="scroll-mt-20 bg-background px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <SectionLabel index="03">Research Laboratory</SectionLabel>
            <Reveal>
              <h2 id="lab-title" className="text-balance text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
                {'Specimens from the lab.'}
              </h2>
            </Reveal>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Six projects at very different stages — from a concept on paper to a working prototype. Each one is labelled with where it really is.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-primary" aria-hidden="true">
          <LazyCanvas className="h-[420px] w-full md:h-[520px]" shadows camera={{ fov: 32, position: [0, 6, 11] }} fallback={null}>
            <ExhibitScene
              items={projects.map((p) => ({ key: p.id, label: p.code, shape: p.object }))}
              selected={hover}
              onSelect={(i) => setOpen(i)}
              cols={3}
              reducedMotion={reducedMotion}
              variant="bench"
            />
          </LazyCanvas>
          <p className="pointer-events-none absolute bottom-4 left-4 rounded-sm bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
            Click a specimen to open its file
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={i * 60}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="group flex h-full w-full flex-col gap-4 rounded-2xl border-2 border-ink bg-card p-5 text-left transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{p.code}</span>
                    <StatusTag status={p.status} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-2xl font-bold leading-tight text-ink">{p.title}</h3>
                    <p className="font-mono text-xs text-muted-foreground">{p.kind}</p>
                  </div>
                  <p className="text-pretty text-sm leading-relaxed text-ink">{p.summary}</p>
                  <span className="mt-auto flex items-center gap-1 font-mono text-xs text-ink underline-offset-4 group-hover:underline">
                    Open the file <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={open === null ? null : projects[open]} onClose={() => setOpen(null)} />
    </section>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[90svh] w-[min(720px,calc(100%-2rem))] overflow-y-auto rounded-3xl border-2 border-ink bg-card p-0 text-ink"
    >
      {project && (
        <article className="flex flex-col">
          <header className="flex items-start justify-between gap-4 border-b-2 border-ink bg-primary p-6">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[11px] uppercase tracking-widest">{`${project.code} · ${project.kind}`}</p>
              <h3 id="project-dialog-title" className="text-balance text-3xl font-extrabold leading-tight md:text-4xl">
                {project.title}
              </h3>
            </div>
            <button type="button" onClick={onClose} aria-label="Close project file" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-ink-foreground">
              <X className="h-4 w-4" />
            </button>
          </header>
          <div className="flex flex-col gap-6 p-6">
            <div className="flex flex-wrap items-center gap-3">
              <StatusTag status={project.status} />
              <p className="font-mono text-xs text-muted-foreground">{project.statusNote}</p>
            </div>
            <p className="text-pretty text-lg leading-relaxed">{project.summary}</p>
            <div className="rounded-2xl bg-muted p-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Focus</p>
              <p className="mt-1 leading-relaxed">{project.focus}</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Implemented so far</p>
                <ul className="flex flex-col gap-1.5">
                  {project.implemented.map((x) => (
                    <li key={x} className="flex gap-2 text-sm leading-relaxed">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Planned / not yet active</p>
                <ul className="flex flex-col gap-1.5">
                  {project.planned.map((x) => (
                    <li key={x} className="flex gap-2 text-sm leading-relaxed">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-ink" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label="Stack">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-ink px-3 py-1 font-mono text-xs">
                  {s}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 border-t border-border pt-5">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-sm text-ink-foreground">
                  View repository <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="font-mono text-xs text-muted-foreground">Repository not public yet.</p>
              )}
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 font-mono text-sm">
                  Live demo <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <p className="font-mono text-xs text-muted-foreground">No public deployment.</p>
              )}
            </div>
          </div>
        </article>
      )}
    </dialog>
  )
}
