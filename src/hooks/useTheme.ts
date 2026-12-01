import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

// The current theme is the data-theme attribute on <html> (index.html sets it first).
// There are two theme buttons on the page (hero and side column); this hook keeps
// both in step by watching that one attribute instead of each keeping its own copy.

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

function read(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read)

  function toggle() {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private browsing can block storage; the theme still switches for this visit.
    }
  }

  return { theme, toggle }
}
