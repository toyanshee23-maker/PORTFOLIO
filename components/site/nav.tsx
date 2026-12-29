'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'museum', label: 'Museum' },
  { id: 'lab', label: 'Lab' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'writing', label: 'Writing' },
  { id: 'inspivia', label: 'INSPIVIA' },
  { id: 'now', label: 'Now' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
      setScrolled(window.scrollY > window.innerHeight * 0.6)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-ink-foreground">
        Skip to content
      </a>
      <div
        className={cn(
          'mx-3 mt-3 flex items-center justify-between rounded-full border px-4 py-2 transition-colors duration-300 md:mx-6',
          scrolled ? 'border-border bg-card/90 backdrop-blur-md' : 'border-transparent bg-transparent',
        )}
      >
        <a href="#top" className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-ink">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[11px] text-accent">
            TS
          </span>
          <span className="hidden sm:inline">THE ORANGE ARCHIVE</span>
        </a>
        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  className={cn(
                    'rounded-full px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:bg-ink/10',
                    active === s.id && 'bg-ink text-ink-foreground hover:bg-ink',
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full bg-ink text-ink-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      <div ref={progressRef} aria-hidden="true" className="mx-auto mt-2 h-0.5 w-[calc(100%-3rem)] origin-left scale-x-0 bg-ink/70" />

      {open && (
        <nav id="mobile-menu" aria-label="Sections" className="mx-3 mt-2 rounded-3xl border border-border bg-card p-3 shadow-xl lg:hidden">
          <ul className="grid grid-cols-2 gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-mono text-sm text-ink hover:bg-muted">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
