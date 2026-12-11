'use client'

import { useContent } from '@/lib/useContent'

export interface FeatureItem { title: string; body: string; status: string }

export function StatusBadge({ status }: { status: string }) {
  const c = useContent()
  return status === 'live' ? (
    <span className="shrink-0 rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">{c.ui.available}</span>
  ) : (
    <span className="shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-xs font-semibold text-warning">{c.ui.soon}</span>
  )
}

export function FeatureCard({ f }: { f: FeatureItem }) {
  return (
    <li data-reveal className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading font-semibold">{f.title}</h3>
        <StatusBadge status={f.status} />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
    </li>
  )
}
