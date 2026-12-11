/** Decorative prescription illustration (pure CSS, no real patient data). */
'use client'

import { useContent } from '@/lib/useContent'

export function RxMock() {
  const c = useContent()
  const rows = [
    ['TAB. NAPA 500 MG', '১+১+১', 'খাবারের পরে', '৫ দিন'],
    ['CAP. OMEPRAZOLE 20 MG', '১+০+১', 'খাবারের আগে', '১৪ দিন'],
    ['TAB. FEXOFENADINE 120 MG', '০+০+১', 'রাতে', '৭ দিন'],
  ]
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rounded-[2rem] bg-primary-soft blur-2xl" />
      <div className="relative rounded-2xl border border-border bg-card p-5 shadow-xl">
        <div className="flex items-start justify-between border-b border-border pb-3">
          <div>
            <p className="font-heading font-bold">{c.mock.doctor}</p>
            <p className="text-xs text-muted-foreground">MBBS, FCPS (Medicine) · BMDC A-00000</p>
          </div>
          <div className="grid size-12 place-items-center rounded-lg border border-border bg-background">
            <div className="grid grid-cols-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className={`size-2 ${[0, 2, 4, 6, 8, 3].includes(i) ? 'bg-foreground' : 'bg-transparent'}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-danger-soft px-2 py-1 font-semibold text-danger">{c.mock.allergy}</span>
          <span className="rounded-full bg-info-soft px-2 py-1 font-semibold text-info">BP 120/80</span>
        </div>
        <ul className="mt-4 space-y-3">
          {rows.map(([name, dose, meal, days]) => (
            <li key={name} className="rounded-xl bg-background p-3">
              <p className="text-sm font-semibold">{name}</p>
              <p className="font-bangla text-sm text-muted-foreground">{dose} — {meal} — {days}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-success-soft px-2 py-1 font-semibold text-success">{c.mock.signed}</span>
          <span className="font-bangla">{c.mock.followUp}</span>
        </div>
      </div>
    </div>
  )
}
