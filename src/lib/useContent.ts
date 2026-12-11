'use client'

import { useEffect } from 'react'
import i18n, { type Content, type Lang } from './i18n'
import { useLang } from './langStore'

export { useLang }

/** The active language's JSON bundle (src/locales/en.json or bn.json), loaded through i18next. */
export function useContent(): Content {
  const lang: Lang = useLang()
  return i18n.getResourceBundle(lang, 'translation') as Content
}

/** Keeps the browser tab title in the active language. */
export function useDocTitle(title: string, withBrand = true) {
  useEffect(() => {
    document.title = withBrand ? `${title} | PrescripMate` : title
  }, [title, withBrand])
}
