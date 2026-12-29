'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '@/components/site/reveal'
import { nowItems, nowUpdatedAt, type NowStatus } from '@/lib/now'
import { useInView, useReducedMotion } from '@/lib/hooks'

const tag: Record<NowStatus, string> = {
  active: '[ACTIVE ]',
  ongoing: '[ONGOING]',
  planned: '[PLANNED]',
  done: '[ DONE  ]',
}

export function NowTerminal() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, '0px', true)
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!seen) return
    if (reduced) {
      setShown(nowItems.length)
      return
    }
    if (shown >= nowItems.length) return
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 500 : 380)
    return () => clearTimeout(t)
  }, [seen, shown, reduced])

  return (
    <section id="now" aria-labelledby="now-title" className="scroll-mt-20 bg-background px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <SectionLabel index="08">Status log</SectionLabel>
          <h2 id="now-title" className="text-balance text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
            {'What’s happening in my world?'}
          </h2>
        </div>

        <div ref={ref} className="rounded-[2rem] border-2 border-ink bg-card p-3 shadow-[10px_10px_0_0_var(--ink)] md:p-5">
          <div className="flex items-center justify-between px-2 pb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>toyanshee@archive: ~/now</span>
            <span>{`updated ${nowUpdatedAt}`}</span>
          </div>
          <div className="crt min-h-80 rounded-2xl p-5 font-mono text-sm leading-relaxed md:p-7 md:text-base">
            <p className="opacity-70">{'$ cat now.log'}</p>
            <ul className="mt-3 flex flex-col gap-1.5" aria-live="polite">
              {nowItems.slice(0, shown).map((item) => (
                <li key={item.text} className="flex gap-3">
                  <span className={item.status === 'planned' ? 'opacity-60' : ''}>{tag[item.status]}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              {'$ '}
              <span aria-hidden="true" className="cursor-blink inline-block h-4 w-2.5 translate-y-0.5 bg-accent" />
            </p>
          </div>
          <p className="px-2 pt-3 font-mono text-[11px] text-muted-foreground">
            {'Legend: ACTIVE = working on it · ONGOING = a habit · PLANNED = not started yet'}
          </p>
        </div>
      </div>
    </section>
  )
}
