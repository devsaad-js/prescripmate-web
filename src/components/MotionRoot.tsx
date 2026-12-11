'use client'

import { useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Page-wide GSAP motion. Views opt in with data attributes:
 *   data-hero             intro sequence on load (staggered, in DOM order)
 *   data-reveal           fades/slides up when scrolled into view (batched, so grids stagger)
 *   data-parallax="-40"   drifts by that many px across the viewport as you scroll
 * Re-runs on route change; everything is reverted on cleanup. Skipped for prefers-reduced-motion.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = (s: string) => gsap.utils.toArray<HTMLElement>(s, root.current!)

      const hero = q('[data-hero]')
      if (hero.length) {
        gsap.from(hero, { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out', stagger: 0.1, delay: 0.05 })
      }

      const reveal = q('[data-reveal]')
      if (reveal.length) {
        gsap.set(reveal, { opacity: 0, y: 36 })
        ScrollTrigger.batch(reveal, {
          start: 'top 88%',
          once: true,
          interval: 0.1,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.09, overwrite: true }),
        })
      }

      q('[data-parallax]').forEach((el) => {
        const dist = Number(el.dataset.parallax) || -40
        gsap.fromTo(el, { y: -dist / 2 }, {
          y: dist / 2, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
      })

      ScrollTrigger.refresh()
    })
  }, { scope: root, dependencies: [pathname], revertOnUpdate: true })

  return <div ref={root}>{children}</div>
}
