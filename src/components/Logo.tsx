'use client'

import Link from 'next/link'
import { useContent } from '@/lib/useContent'

export function Logo() {
  const c = useContent()
  return (
    <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight" aria-label={c.ui.homeAria}>
      <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 4v16M6 4h5a4 4 0 0 1 0 8H6M11 12l7 8M18 12l-5 5" />
        </svg>
      </span>
      <span>Prescrip<span className="text-primary">Mate</span></span>
    </Link>
  )
}
