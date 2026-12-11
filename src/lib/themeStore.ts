'use client'

import { useSyncExternalStore } from 'react'
import { THEME_KEY } from './themeScript'

export type Theme = 'light' | 'dark'


const listeners = new Set<() => void>()

function read(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function setTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.add('theme-fading')
  root.dataset.theme = theme
  try { localStorage.setItem(THEME_KEY, theme) } catch { /* private mode: lasts for this visit only */ }
  listeners.forEach((l) => l())
  window.setTimeout(() => root.classList.remove('theme-fading'), 400)
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => { listeners.delete(cb) }
}

/** Server and hydration pass read 'light' (the default), then React syncs with the real attribute. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => 'light')
}
