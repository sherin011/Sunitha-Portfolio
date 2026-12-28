'use client'

import { useEffect, useRef } from 'react'

export default function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const area = ref.current!
    const media = matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)')
    let frame = 0
    function move(event: PointerEvent) {
      if (!media.matches || scrollY > innerHeight || event.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        area.style.setProperty('--mx', String(event.clientX / innerWidth - 0.5))
        area.style.setProperty('--my', String(event.clientY / innerHeight - 0.5))
      })
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <div ref={ref} className="scene">
      {children}
    </div>
  )
}
