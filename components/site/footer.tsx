import { ArrowUp, Code2, Mail } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import { links, profile } from '@/lib/content'

const social = [
  { label: 'GitHub', href: links.github, icon: Github },
  { label: 'LinkedIn', href: links.linkedin, icon: Linkedin },
  { label: 'LeetCode', href: links.leetcode, icon: Code2 },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-background px-5 py-16 md:px-10">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border-2 border-ink bg-card p-4 shadow-[10px_10px_0_0_var(--ink)] md:p-6">
        <div className="crt flex min-h-80 flex-col items-center justify-center gap-6 rounded-[1.75rem] p-8 text-center font-mono">
          <p className="text-xs uppercase tracking-[0.3em] opacity-70">{'System is shutting down…'}</p>
          <p className="text-balance text-2xl leading-snug md:text-4xl">{'Thanks for exploring my little corner of the internet.'}</p>
          <p className="text-sm opacity-80">Built with curiosity, coffee and code.</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-accent/50 hover:bg-accent hover:text-ink"
                >
                  <s.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm text-ink [text-shadow:none]">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Reboot — back to top
          </a>
        </div>
        <p className="px-2 pt-4 text-center font-mono text-xs text-muted-foreground">{`© 2026 ${profile.name}.`}</p>
      </div>
    </footer>
  )
}
