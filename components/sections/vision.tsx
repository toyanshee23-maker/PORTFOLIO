import { Reveal, SectionLabel } from '@/components/site/reveal'
import { vision } from '@/lib/content'

export function Vision() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="scroll-mt-20 bg-ink px-5 py-24 text-ink-foreground md:px-10 md:py-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <div className="[&_p]:text-ink-foreground/70">
          <SectionLabel index="09">Letter from the editor</SectionLabel>
        </div>
        <Reveal>
          <h2 id="vision-title" className="text-balance text-5xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
            {'I want to build something '}
            <span className="text-primary">worth remembering</span>
            {' before graduation.'}
          </h2>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {vision.ideas.map((idea, i) => (
            <Reveal key={idea.title} delay={i * 100} className="flex flex-col gap-3 border-t-2 border-accent pt-5">
              <h3 className="text-2xl font-bold">{idea.title}</h3>
              <p className="leading-relaxed text-ink-foreground/80">{idea.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col gap-6 rounded-3xl bg-ink-foreground p-6 text-ink md:p-10">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em]">Not only code</h3>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vision.beyondCode.map((b) => (
              <li key={b.title} className="flex flex-col gap-1">
                <p className="text-xl font-bold">{b.title}</p>
                <p className="text-sm leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
