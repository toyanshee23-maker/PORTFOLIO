'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { useInView } from '@/lib/hooks'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: ElementType
}) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, '0px 0px -10% 0px', true)
  return (
    <Tag ref={ref} className={cn('reveal', seen && 'is-visible', className)} style={{ '--delay': `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  )
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span className="rounded-sm bg-ink px-1.5 py-0.5 text-accent">{index}</span>
      {children}
    </p>
  )
}
