'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ButtonLink } from './Button'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import { ScrollProgress } from './ScrollProgress'
import { ThemeToggle } from './ThemeToggle'
import { appHref } from '@/lib/site'
import { useContent } from '@/lib/useContent'

export function Header() {
  const c = useContent()
  const header = useRef<HTMLElement>(null)
  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur transition-shadow">
      <ScrollProgress headerRef={header} />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label={c.ui.mainNav} className="hidden items-center gap-1 md:flex">
          {c.nav.map((n) => (
            <Link key={n.path} href={n.path} className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-primary-soft hover:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <ButtonLink href={appHref} className="max-sm:hidden whitespace-nowrap">{c.ui.ctaShort}</ButtonLink>
          {/* CSS-only mobile menu */}
          <details className="group relative md:hidden">
            <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-xl border border-border bg-card [&::-webkit-details-marker]:hidden" aria-label={c.ui.menu}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="absolute right-0 top-14 w-64 rounded-2xl border border-border bg-card p-2 shadow-lg">
              {c.nav.map((n) => (
                <Link key={n.path} href={n.path} className="block rounded-lg px-3 py-3 font-medium hover:bg-primary-soft">
                  {n.label}
                </Link>
              ))}
              <ButtonLink href={appHref} className="mt-2 w-full">{c.ui.ctaLabel}</ButtonLink>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
