'use client'

import { useEffect, type ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/lib/i18n'
import { useLang } from '@/lib/langStore'

export function I18nProvider({ children }: { children: ReactNode }) {
  const lang = useLang()
  useEffect(() => {
    void i18n.changeLanguage(lang)
    // <html lang> drives the Bangla font (Hind Siliguri) and screen readers
    document.documentElement.lang = lang
  }, [lang])
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
