import Image from 'next/image'
import { Reveal, SectionLabel } from '@/components/site/reveal'
import { about, profile } from '@/lib/content'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="paper-grain scroll-mt-20 bg-background px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink pb-3">
            <SectionLabel index="01">The Profile Issue</SectionLabel>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{'Feature — p. 01'}</p>
          </div>
          <Reveal>
            <h2 id="about-title" className="text-balance text-5xl font-extrabold leading-[0.95] tracking-tight text-ink md:text-7xl lg:text-8xl">
              {about.heading}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-ink md:columns-2 md:block md:gap-8 [&>p]:mb-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:text-7xl first-letter:font-extrabold first-letter:leading-[0.8] first-letter:text-primary' : ''}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200} className="flex flex-col gap-8 lg:col-span-5">
          <figure className="flex items-center gap-5">
            <Image
              src="/images/toyanshee.png"
              alt="Portrait of Toyanshee Singh wearing glasses and a white embroidered kurta, outdoors in a garden."
              width={312}
              height={377}
              className="h-32 w-32 shrink-0 rounded-full border-2 border-ink object-cover object-top md:h-40 md:w-40"
              sizes="160px"
            />
            <figcaption className="flex flex-col gap-1">
              <span className="text-2xl font-extrabold text-ink">{profile.name}</span>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{profile.degree}</span>
            </figcaption>
          </figure>
          <blockquote className="rounded-3xl bg-primary p-8 text-ink">
            <p className="text-pretty text-3xl font-bold leading-tight md:text-4xl">{`“${about.pullQuote}”`}</p>
            <footer className="mt-4 font-mono text-xs uppercase tracking-widest">{`— ${profile.name}`}</footer>
          </blockquote>

          <dl className="grid grid-cols-3 overflow-hidden rounded-2xl border-2 border-ink bg-card">
            {about.academic.map((a, i) => (
              <div key={a.label} className={`flex flex-col gap-1 p-4 ${i > 0 ? 'border-l-2 border-ink' : ''}`}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{a.label}</dt>
                <dd className="text-pretty text-sm font-semibold leading-snug text-ink">{a.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Index of interests</p>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((t) => (
                <li key={t} className="rounded-full border border-ink px-3 py-1 font-mono text-xs text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
