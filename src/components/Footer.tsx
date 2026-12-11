'use client'

import Link from 'next/link'
import { Logo } from './Logo'
import { appHref, site } from '@/lib/site'
import { useContent } from '@/lib/useContent'

export function Footer() {
  const c = useContent()
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">{c.ui.footerTagline}</p>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-sm font-semibold">{c.ui.explore}</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {c.nav.map((n) => (
              <li key={n.path}><Link href={n.path} className="hover:text-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-heading text-sm font-semibold">{c.ui.getGoing}</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={appHref} className="hover:text-foreground">{c.ui.signIn}</a></li>
            <li><a href={`mailto:${site.contactEmail}`} className="hover:text-foreground">{site.contactEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {site.name}. {c.ui.rights}
      </div>
    </footer>
  )
}
