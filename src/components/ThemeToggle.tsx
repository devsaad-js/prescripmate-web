'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { setTheme, useTheme } from '@/lib/themeStore'
import { useContent } from '@/lib/useContent'

export function ThemeToggle() {
  const c = useContent()
  const theme = useTheme()
  const icon = useRef<SVGSVGElement>(null)
  const dark = theme === 'dark'

  function toggle() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && icon.current) {
      gsap.fromTo(icon.current, { rotate: -90, scale: 0.4, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' })
    }
    setTheme(dark ? 'light' : 'dark')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? c.ui.themeToLight : c.ui.themeToDark}
      title={dark ? c.ui.themeToLight : c.ui.themeToDark}
      className="grid size-11 place-items-center rounded-xl border border-border bg-card hover:bg-primary-soft"
    >
      <svg ref={icon} viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}
