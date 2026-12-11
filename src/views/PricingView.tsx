'use client'

import { ButtonLink } from '@/components/Button'
import { appHref } from '@/lib/site'
import { useContent, useDocTitle } from '@/lib/useContent'

export function PricingView() {
  const c = useContent()
  useDocTitle(c.meta.pricing.title)
  const p = c.pricing
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header data-hero className="max-w-3xl">
        <h1 className="font-heading text-4xl font-bold tracking-tight">{p.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{p.intro}</p>
      </header>

      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {p.plans.map((pl) => {
          const start = pl.action === 'start'
          return (
            <li key={pl.name} data-reveal className={`flex flex-col rounded-2xl border bg-card p-6 ${'highlight' in pl && pl.highlight ? 'border-primary ring-2 ring-primary' : 'border-border'}`}>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-lg font-bold">{pl.name}</h2>
                {'highlight' in pl && pl.highlight && <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">{c.ui.popular}</span>}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{pl.who}</p>
              <p className="mt-5 font-heading text-3xl font-bold">{pl.price}</p>
              <p className="text-sm text-muted-foreground">{pl.note}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm">
                {pl.features.map((f) => (
                  <li key={f} className="flex gap-2"><span aria-hidden className="text-success">✓</span><span>{f}</span></li>
                ))}
              </ul>
              <ButtonLink href={start ? appHref : '/contact'} variant={start || ('highlight' in pl && pl.highlight) ? 'primary' : 'outline'} className="mt-6 w-full">
                {start ? c.ui.ctaLabel : c.ui.talk}
              </ButtonLink>
            </li>
          )
        })}
      </ul>

      <section data-reveal className="mt-14 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-xl font-bold">{p.addOnsTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{p.addOnsNote}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.addOns.map((a) => <li key={a} className="rounded-full bg-primary-soft px-3 py-1.5 text-sm font-medium text-primary-strong">{a}</li>)}
        </ul>
      </section>

      <section data-reveal className="mt-14 max-w-3xl">
        <h2 className="font-heading text-2xl font-bold">{p.faqTitle}</h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
          {p.faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
