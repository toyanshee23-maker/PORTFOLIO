'use client'

import { ArrowUpRight, Newspaper } from 'lucide-react'
import { useState } from 'react'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { links, newsletter, profile } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Writing() {
  const [open, setOpen] = useState(false)

  return (
    <section id="writing" aria-labelledby="writing-title" className="paper-grain scroll-mt-20 bg-card px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionLabel index="06">The Newsroom</SectionLabel>
          <Reveal>
            <h2 id="writing-title" className="text-balance text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
              {'I write, too.'}
            </h2>
          </Reveal>
          <p className="text-pretty text-lg leading-relaxed text-ink">{newsletter.description}</p>
          <div className="flex flex-col gap-1 rounded-2xl border-2 border-ink bg-background p-5">
            <p className="text-3xl font-extrabold text-ink">{newsletter.milestone}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{newsletter.milestoneNote}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={links.newsletter}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-mono text-sm text-ink-foreground transition-colors hover:bg-primary hover:text-ink"
            >
              Read the latest edition <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="newspaper-inside"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-3 font-mono text-sm text-ink hover:bg-accent"
            >
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              {open ? 'Fold the paper' : 'Open the paper'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7" style={{ perspective: '1800px' }}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:aspect-[5/4] sm:max-w-none">
            {/* Inside spread */}
            <div
              id="newspaper-inside"
              aria-hidden={!open}
              className="absolute inset-0 flex flex-col gap-4 rounded-sm border border-ink/40 bg-paper bg-background p-5 shadow-[10px_14px_0_0_var(--ink)] sm:p-8"
            >
              <p className="border-b-2 border-ink pb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-ink">Inside this edition</p>
              <div className="grid flex-1 gap-4 sm:grid-cols-3">
                {newsletter.columns.map((c) => (
                  <article key={c.title} className="flex flex-col gap-2 border-ink/30 sm:border-l sm:pl-4 first:border-0 first:pl-0">
                    <h3 className="text-xl font-extrabold leading-tight text-ink">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-ink">{c.text}</p>
                  </article>
                ))}
              </div>
              <a href={links.newsletter} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="self-start font-mono text-xs text-ink underline underline-offset-4">
                Continue reading on LinkedIn
              </a>
            </div>

            {/* Front page — swings open like a cover */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              tabIndex={open ? -1 : 0}
              aria-label="Open The Learning Loop newspaper"
              className={cn(
                'absolute inset-0 flex origin-left flex-col gap-4 rounded-sm border border-ink/40 bg-card p-5 text-left shadow-[10px_14px_0_0_var(--ink)] transition-transform duration-1000 ease-[cubic-bezier(0.6,0,0.2,1)] [backface-visibility:hidden] [transform-style:preserve-3d] sm:p-8',
                open ? '[transform:rotateY(-165deg)]' : '[transform:rotateY(0deg)] hover:[transform:rotateY(-8deg)]',
              )}
            >
              <div className="flex items-center justify-between border-b border-ink pb-2 font-mono text-[10px] uppercase tracking-widest text-ink">
                <span>Vol. I</span>
                <span>Tech · AI · Learning</span>
                <span>Dec 2026</span>
              </div>
              <p className="text-center text-5xl font-extrabold leading-none tracking-tight text-ink sm:text-7xl">{newsletter.name}</p>
              <p className="border-y-2 border-ink py-1 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-ink">{`By ${profile.name}`}</p>
              <div className="grid flex-1 grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-2">
                  <p className="text-balance text-2xl font-bold leading-tight text-ink">{`Student writer’s newsletter passes ${newsletter.milestone}`}</p>
                  <p className="text-sm leading-relaxed text-ink">{`Counted ${newsletter.milestoneNote}.`}</p>
                </div>
                <div className="flex flex-col justify-between rounded-sm bg-primary p-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Tap to open</span>
                  <Newspaper className="h-8 w-8 text-ink" aria-hidden="true" />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
