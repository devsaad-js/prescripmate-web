import Link from 'next/link'
import type { ComponentProps } from 'react'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus-visible:outline-2 min-h-11 px-5 text-sm sm:text-base'
const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-strong hover:text-white',
  outline: 'border border-border bg-card text-foreground hover:bg-primary-soft',
  ghost: 'text-foreground hover:bg-primary-soft',
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return <Link {...props} className={`${base} ${variants[variant]} ${className}`} />
}
