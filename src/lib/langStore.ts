'use client'

import { useSyncExternalStore } from 'react'
import i18n, { STORAGE_KEY, type Lang } from './i18n'

/**
 * The visitor's language. Server and the hydration pass always read 'en' (getServerSnapshot),
 * then React re-renders with the saved choice, so there is no hydration mismatch.
 */
const listeners = new Set<() => void>()

function read(): Lang {
  try { return localStorage.getItem(STORAGE_KEY) === 'bn' ? 'bn' : 'en' } catch { return 'en' }
}

export function setLanguage(lang: Lang) {
  try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* private mode: lasts for this visit only */ }
  void i18n.changeLanguage(lang)
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  window.addEventListener('storage', cb) // other tabs
  return () => { listeners.delete(cb); window.removeEventListener('storage', cb) }
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => 'en')
}
