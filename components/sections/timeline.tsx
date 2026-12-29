import { Award, BookOpen, Flag, PenLine, Repeat, Users } from 'lucide-react'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { timeline, type TimelineKind } from '@/lib/content'
import { cn } from '@/lib/utils'

const kindIcon: Record<TimelineKind, typeof Award> = {
  Milestone: Flag,
  Participation: Users,
  Founded: Award,
  Publication: PenLine,
  Practice: Repeat,
}

export function Timeline() {
  return (
    <section id="timeline" aria-labelledby="timeline-title" className="scroll-mt-20 bg-primary px-5 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="flex flex-col gap-4">
          <SectionLabel index="04">Archive Records</SectionLabel>
          <Reveal>
            <h2 id="timeline-title" className="text-balance text-5xl font-extrabold tracking-tight md:text-7xl">
              {'Small steps. Serious ambitions.'}
            </h2>
          </Reveal>
          <p className="flex items-center gap-2 font-mono text-xs">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Records are labelled by type — participation is filed as participation, not as an award.
          </p>
        </div>

        <ol className="relative flex flex-col gap-8 before:absolute before:bottom-0 before:left-4 before:top-0 before:w-0.5 before:bg-ink md:before:left-1/2">
          {timeline.map((t, i) => {
            const Icon = kindIcon[t.kind]
            const left = i % 2 === 0
            return (
              <li key={t.title} className="relative grid grid-cols-[2rem_1fr] gap-4 md:grid-cols-2 md:gap-16">
                <span
                  aria-hidden="true"
                  className="relative z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-accent md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <Reveal delay={60} className={cn(left ? 'md:col-start-1' : 'md:col-start-2')}>
                  <article
                    className={cn(
                      'relative flex flex-col gap-3 border-2 border-ink bg-card p-6 shadow-[6px_6px_0_0_var(--ink)]',
                      t.kind === 'Founded' || t.kind === 'Publication' ? 'rounded-none outline-1 outline-offset-4 outline-ink outline-dashed' : 'rounded-2xl',
                      left ? 'md:-rotate-1' : 'md:rotate-1',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      <span>{t.chapter}</span>
                      <span className="rounded-sm border border-ink px-1.5 py-0.5 text-ink">{t.kind}</span>
                    </div>
                    <h3 className="text-balance text-2xl font-bold leading-tight">{t.title}</h3>
                    <p className="leading-relaxed text-ink">{t.text}</p>
                    {t.date && <p className="font-mono text-xs text-muted-foreground">{`Filed: ${t.date}`}</p>}
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
