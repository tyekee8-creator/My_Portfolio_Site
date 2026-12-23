import { useCallback, useEffect, useState } from 'react'

const COLORS = { dark: '#0A101C', light: '#F6F8FB' }

export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme])
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable; the choice just won't persist */
    }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { theme, toggle }
}
