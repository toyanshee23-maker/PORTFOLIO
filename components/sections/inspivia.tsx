import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { inspivia, links } from '@/lib/content'

export function Inspivia() {
  return (
    <section id="inspivia" aria-labelledby="inspivia-title" className="scroll-mt-20 bg-accent px-5 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <SectionLabel index="07">Where I work</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <p className="font-mono text-sm uppercase tracking-[0.2em]">{inspivia.role}</p>
            <Reveal>
              <h2 id="inspivia-title" className="text-7xl font-extrabold leading-none tracking-tighter md:text-9xl">
                {inspivia.name}
              </h2>
            </Reveal>
            <p className="text-balance text-2xl font-bold leading-snug md:text-3xl">{inspivia.tagline}</p>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed">{inspivia.intro}</p>
            <a
              href={links.inspiviaLinkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-sm text-ink-foreground transition-transform hover:-translate-y-0.5"
            >
              See INSPIVIA posts on LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
