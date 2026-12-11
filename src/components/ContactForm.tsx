'use client'

import { useState } from 'react'
import { site } from '@/lib/site'
import { useContent } from '@/lib/useContent'

/** No server mail service yet: this opens the visitor's email app with the message filled in. */
export function ContactForm() {
  const f = useContent().contact.form
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = [`${f.mailName}: ${d.get('name')}`, `${f.mailOrg}: ${d.get('org') || '-'}`, `${f.mailPhone}: ${d.get('phone') || '-'}`, `${f.mailInterest}: ${d.get('plan')}`, '', String(d.get('message'))].join('\n')
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(f.mailSubject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'mt-1 w-full min-h-11 rounded-xl border border-border bg-background px-3 py-2 focus-visible:outline-2'
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">{f.name}
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium">{f.org}
          <input name="org" autoComplete="organization" className={field} />
        </label>
        <label className="text-sm font-medium">{f.phone}
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} />
        </label>
        <label className="text-sm font-medium">{f.interest}
          <select name="plan" className={field} defaultValue={f.options[0]} key={f.options[0]}>
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">{f.message}
        <textarea name="message" required rows={5} className={`${field} min-h-32`} />
      </label>
      <button type="submit" className="min-h-12 w-full rounded-xl bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-strong hover:text-white sm:w-auto">
        {f.send}
      </button>
      {sent && <p role="status" className="text-sm text-muted-foreground">{f.sent} {site.contactEmail}.</p>}
    </form>
  )
}
