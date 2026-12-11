'use client'

import { ButtonLink } from '@/components/Button'
import { ContactForm } from '@/components/ContactForm'
import { appHref, site } from '@/lib/site'
import { useContent, useDocTitle } from '@/lib/useContent'

export function ContactView() {
  const c = useContent()
  useDocTitle(c.meta.contact.title)
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
      <div data-hero className="space-y-5">
        <h1 className="font-heading text-4xl font-bold tracking-tight">{c.contact.title}</h1>
        <p className="text-lg text-muted-foreground">{c.contact.intro}</p>
        <p>
          <span className="text-sm text-muted-foreground">{c.ui.email}</span><br />
          <a href={`mailto:${site.contactEmail}`} className="font-semibold text-primary-strong hover:underline">{site.contactEmail}</a>
        </p>
        <div className="rounded-2xl bg-primary-soft p-5">
          <p className="font-heading font-semibold text-primary-strong">{c.contact.tryTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{c.contact.tryBody}</p>
          <ButtonLink href={appHref} className="mt-4">{c.ui.ctaLabel}</ButtonLink>
        </div>
      </div>
      <div data-hero><ContactForm /></div>
    </div>
  )
}
