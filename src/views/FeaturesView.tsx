'use client'

import { ButtonLink } from '@/components/Button'
import { FeatureCard } from '@/components/FeatureCard'
import { appHref } from '@/lib/site'
import { useContent, useDocTitle } from '@/lib/useContent'

export function FeaturesView() {
  const c = useContent()
  useDocTitle(c.meta.features.title)
  const f = c.features
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header data-hero className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold tracking-tight">{f.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{f.intro}</p>
        <nav aria-label={f.groupsAria} className="mt-6 flex flex-wrap gap-2">
          {f.groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-primary-soft">{g.title}</a>
          ))}
        </nav>
      </header>
      <div className="mt-12 space-y-16">
        {f.groups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-24">
            <h2 className="font-heading text-2xl font-bold">{g.title}</h2>
            <p className="mt-1 max-w-2xl text-muted-foreground">{g.blurb}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((it) => <FeatureCard key={it.title} f={it} />)}
            </ul>
          </section>
        ))}
      </div>
      <div data-reveal className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-primary-soft p-8">
        <p className="font-heading text-xl font-semibold text-primary-strong">{f.ctaText}</p>
        <ButtonLink href={appHref}>{c.ui.ctaLabel}</ButtonLink>
      </div>
    </div>
  )
}
