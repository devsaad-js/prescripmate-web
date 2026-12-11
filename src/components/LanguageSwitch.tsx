'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { setLanguage } from '@/lib/langStore'
import { useContent, useLang } from '@/lib/useContent'

gsap.registerPlugin(useGSAP)

function FlagEN() {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}

function FlagBN() {
  return (
    <svg viewBox="0 0 20 12" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden>
      <rect width="20" height="12" fill="#006a4e" />
      <circle cx="9" cy="6" r="3.6" fill="#f42a41" />
    </svg>
  )
}

/**
 * Two languages only, so a single pill: it shows just the ACTIVE language (flag + code).
 * Clicking swaps to the other one, with a small GSAP flip of the flag and label.
 */
export function LanguageSwitch() {
  const c = useContent()
  const lang = useLang()
  const inner = useRef<HTMLSpanElement>(null)
  const flagBox = useRef<HTMLSpanElement>(null)
  const mounted = useRef(false)
  const bn = lang === 'bn'

  useGSAP(() => {
    if (!mounted.current) { mounted.current = true; return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(flagBox.current, { rotationY: -90, scale: 0.6, opacity: 0 }, { rotationY: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' })
    gsap.fromTo(inner.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' })
  }, { dependencies: [bn] })

  return (
    <button
      type="button"
      onClick={() => setLanguage(bn ? 'en' : 'bn')}
      aria-label={c.ui.switchAria}
      title={c.ui.switchAria}
      className="flex h-11 w-[4.5rem] items-center justify-center gap-1.5 rounded-xl border border-border bg-card text-sm font-semibold hover:border-primary hover:bg-primary-soft"
      style={{ perspective: 200 }}
    >
      <span ref={flagBox} className="block size-5 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
        {bn ? <FlagBN /> : <FlagEN />}
      </span>
      <span ref={inner}>{bn ? 'BN' : 'EN'}</span>
    </button>
  )
}
