'use client'

import Link from 'next/link'
import { ButtonLink } from '@/components/Button'
import { FeatureCard } from '@/components/FeatureCard'
import { RxMock } from '@/components/RxMock'
import { appHref } from '@/lib/site'
import { useContent, useDocTitle } from '@/lib/useContent'

export function HomeView() {
  const c = useContent()
  useDocTitle(c.meta.home.title, false)
  const h = c.home
  const spotlight = c.features.groups.flatMap((g) => g.items).filter((f) => f.status === 'live').slice(0, 6)
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <p data-hero className="inline-block rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary-strong">{h.badge}</p>
          <h1 data-hero className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            {h.h1Before}<span className="text-primary">{h.h1Accent}</span>{h.h1After}
          </h1>
          <p data-hero className="max-w-xl text-lg text-muted-foreground">{h.lead}</p>
          <div data-hero className="flex flex-wrap gap-3">
            <ButtonLink href={appHref} className="min-h-12 px-7 text-base">{c.ui.ctaLabel}</ButtonLink>
            <ButtonLink href="/features" variant="outline" className="min-h-12 px-7 text-base">{c.ui.seeAllFeatures}</ButtonLink>
          </div>
          <p data-hero className="text-sm text-muted-foreground">{h.freeNote}</p>
        </div>
        <div data-hero data-parallax="-50"><RxMock /></div>
      </section>

      <section className="border-y border-border bg-card">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {h.highlights.map((x) => (
            <li key={x.title} data-reveal>
              <h2 className="font-heading font-semibold">{x.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{x.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 data-reveal className="font-heading text-3xl font-bold">{h.howTitle}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {h.steps.map((s, i) => (
            <li key={s.title} data-reveal className="rounded-2xl border border-border bg-card p-6">
              <span className="grid size-9 place-items-center rounded-full bg-primary font-heading font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-4 font-heading text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 data-reveal className="font-heading text-3xl font-bold">{h.spotlightTitle}</h2>
            <Link href="/features" className="font-semibold text-primary-strong hover:underline">{c.ui.viewAll}</Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spotlight.map((f) => <FeatureCard key={f.title} f={f} />)}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 data-reveal className="font-heading text-3xl font-bold">{h.whoTitle}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {h.who.map((w) => (
            <div key={w.title} data-reveal className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div data-reveal className="rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12">
          <h2 data-reveal className="font-heading text-3xl font-bold">{h.ctaTitle}</h2>
          <p className="mt-3 max-w-2xl opacity-90">{h.ctaBody}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={appHref} className="min-h-12 bg-white px-7 text-base text-primary-strong hover:bg-primary-soft hover:text-primary-strong">{c.ui.ctaLabel}</ButtonLink>
            <ButtonLink href="/pricing" variant="ghost" className="min-h-12 border border-white/40 px-7 text-base text-white hover:bg-white/10">{c.ui.seePricing}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
