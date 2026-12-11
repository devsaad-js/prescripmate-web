'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Thin reading-progress bar along the bottom edge of the header, plus a header shadow once scrolled. */
export function ScrollProgress({ headerRef }: { headerRef: React.RefObject<HTMLElement | null> }) {
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const set = gsap.quickSetter(bar.current, 'scaleX')
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => set(self.progress),
    })
    ScrollTrigger.create({
      start: 8,
      end: 'max',
      onToggle: (self) => headerRef.current?.classList.toggle('shadow-md', self.isActive),
    })
  }, [])

  return <div ref={bar} aria-hidden className="scroll-progress absolute inset-x-0 bottom-[-1px] h-0.5 bg-primary" />
}
