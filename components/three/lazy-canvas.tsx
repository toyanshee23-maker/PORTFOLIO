'use client'

import { Canvas, type CanvasProps } from '@react-three/fiber'
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { supportsWebGL, useInView } from '@/lib/hooks'
import { cn } from '@/lib/utils'

type LazyCanvasProps = Omit<CanvasProps, 'children'> & {
  className?: string
  fallback: ReactNode
  children: ReactNode
  /** Prefetch distance before the canvas enters the viewport. */
  rootMargin?: string
}

/**
 * Mounts a WebGL canvas only once it nears the viewport, pauses rendering
 * while off-screen, and renders `fallback` when WebGL is unavailable.
 */
export function LazyCanvas({ className, fallback, children, rootMargin = '300px', ...canvasProps }: LazyCanvasProps) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, rootMargin)
  const [mounted, setMounted] = useState(false)
  const [webgl, setWebgl] = useState<boolean | null>(null)

  useEffect(() => {
    setWebgl(supportsWebGL())
  }, [])

  useEffect(() => {
    if (near) setMounted(true)
  }, [near])

  return (
    <div ref={ref} className={cn('relative', className)}>
      {webgl === false ? (
        fallback
      ) : mounted ? (
        <CanvasErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.75]}
            frameloop={near ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            {...canvasProps}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  )
}

/** WebGL can be reported as available yet still fail to create a context (blocklisted GPUs, sandboxes). */
class CanvasErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
