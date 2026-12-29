'use client'

import { ArrowUpRight, Check, Code2, Copy, Mail } from 'lucide-react'
import { Github, Linkedin } from '@/components/site/brand-icons'
import { lazy, useState } from 'react'
import { LazyCanvas } from '@/components/three/lazy-canvas'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { links, profile } from '@/lib/content'
import { useReducedMotion } from '@/lib/hooks'

const PhoneScene = lazy(() => import('@/components/three/phone-scene'))

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello Toyanshee — an idea')}`

const channels = [
  { label: 'LinkedIn', href: links.linkedin, icon: Linkedin },
  { label: 'GitHub', href: links.github, icon: Github },
  { label: 'LeetCode', href: links.leetcode, icon: Code2 },
]

export function Contact() {
  const reduced = useReducedMotion()
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    setTimeout(() => setCopied('idle'), 2400)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-primary px-5 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionLabel index="10">Switchboard</SectionLabel>
          <Reveal>
            <h2 id="contact-title" className="text-balance text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
              {'Have an interesting idea? Let’s build something.'}
            </h2>
          </Reveal>
          <p className="max-w-md text-pretty text-lg leading-relaxed">
            Open to internships, collaborations, hackathon teams, writing and student-community projects. Email is the fastest way to reach me.
          </p>

          <div className="flex flex-col gap-3 rounded-2xl border-2 border-ink bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <a href={mailto} className="flex items-center gap-3 font-mono text-base font-semibold underline-offset-4 hover:underline">
              <Mail className="h-5 w-5" aria-hidden="true" />
              {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2 font-mono text-sm text-ink-foreground">
              {copied === 'ok' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              <span aria-live="polite">{copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed — select it' : 'Copy email'}</span>
            </button>
          </div>

          <ul className="flex flex-wrap gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2 font-mono text-sm hover:bg-ink hover:text-ink-foreground">
                  <c.icon className="h-4 w-4" aria-hidden="true" />
                  {c.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-background" aria-hidden="true">
          <LazyCanvas className="h-[380px] w-full md:h-[480px]" camera={{ fov: 30, position: [0, 2.6, 6.5] }} fallback={null}>
            <PhoneScene onCall={() => (window.location.href = mailto)} reducedMotion={reduced} />
          </LazyCanvas>
          <p className="pointer-events-none absolute bottom-4 left-4 rounded-sm bg-ink px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
            Lift the handset to write an email
          </p>
        </div>
      </div>
    </section>
  )
}
