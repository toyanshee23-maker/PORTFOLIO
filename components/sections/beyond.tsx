'use client'

import { ArrowUpRight, Code2 } from 'lucide-react'
import { Github, Linkedin } from '@/components/site/brand-icons'
import useSWR from 'swr'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { exploring, links } from '@/lib/content'

type Repo = { name: string; description: string | null; url: string; language: string | null; pushedAt: string }

const fetcher = (url: string) => fetch(url).then((r) => r.json() as Promise<{ ok: boolean; repos: Repo[] }>)

const profiles = [
  { name: 'GitHub', handle: links.githubUser, href: links.github, icon: Github, note: 'Code, experiments and public repositories.' },
  { name: 'LeetCode', handle: 'TOYANSHEE12', href: links.leetcode, icon: Code2, note: 'Where I practise data structures and algorithms.' },
  { name: 'LinkedIn', handle: 'Toyanshee Singh', href: links.linkedin, icon: Linkedin, note: 'Writing, updates and The Learning Loop.' },
]

export function Beyond() {
  const { data, isLoading } = useSWR('/api/github', fetcher, { revalidateOnFocus: false })

  return (
    <section id="beyond" aria-labelledby="beyond-title" className="scroll-mt-20 bg-background px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-4">
          <SectionLabel index="05">Off the syllabus</SectionLabel>
          <Reveal>
            <h2 id="beyond-title" className="text-balance text-4xl font-extrabold tracking-tight text-ink md:text-6xl">
              {'Beyond the Classroom.'}
            </h2>
          </Reveal>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {profiles.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={i * 80}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col gap-6 rounded-2xl border-2 border-ink bg-card p-6 transition-colors hover:bg-accent"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-accent">
                      <p.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-2xl font-bold text-ink">{p.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{`@${p.handle}`}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink">{p.note}</p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 rounded-3xl bg-ink p-6 text-ink-foreground lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Recently pushed on GitHub</p>
              <p className="font-mono text-[11px] text-ink-foreground/60">live from the GitHub API</p>
            </div>
            {isLoading ? (
              <ul className="flex flex-col gap-2" aria-label="Loading repositories">
                {[0, 1, 2].map((i) => (
                  <li key={i} className="h-14 animate-pulse rounded-xl bg-ink-foreground/10" />
                ))}
              </ul>
            ) : data?.ok && data.repos.length > 0 ? (
              <ul className="flex flex-col divide-y divide-ink-foreground/15">
                {data.repos.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-4 py-3">
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <span className="truncate font-mono text-sm font-semibold group-hover:text-accent">{r.name}</span>
                        {r.description && <span className="line-clamp-1 text-sm text-ink-foreground/70">{r.description}</span>}
                      </div>
                      {r.language && <span className="shrink-0 rounded-full border border-ink-foreground/30 px-2 py-0.5 font-mono text-[11px]">{r.language}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="leading-relaxed text-ink-foreground/80">
                {'Couldn’t reach GitHub right now. '}
                <a href={links.github} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-4">
                  Browse the repositories directly
                </a>
                .
              </p>
            )}
          </div>

          <div id="exploring" className="flex flex-col gap-4 rounded-3xl border-2 border-ink bg-primary p-6 text-ink lg:col-span-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em]">Currently Exploring</h3>
            <ul className="flex flex-col gap-4">
              {exploring.map((e) => (
                <li key={e.title} className="flex flex-col gap-0.5 border-b border-ink/30 pb-3 last:border-0">
                  <p className="text-lg font-bold">{e.title}</p>
                  <p className="text-sm leading-relaxed">{e.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
