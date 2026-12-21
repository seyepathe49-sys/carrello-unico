import type { ThemeName } from '@/lib/types'

const KEY = 'carrello-unico-theme'

export function readTheme(): ThemeName {
  const stored = localStorage.getItem(KEY)
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme: ThemeName) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  const color = theme === 'dark' ? '#08090a' : '#fbfbfc'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
}

export function saveTheme(theme: ThemeName) {
  localStorage.setItem(KEY, theme)
  applyTheme(theme)
}
