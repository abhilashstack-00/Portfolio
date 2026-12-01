import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

// Switches between the day (light) and night (dark) themes.
// "className" lets each place on the page give the button its own shape.
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const label = theme === 'light' ? 'Switch to night (dark) theme' : 'Switch to day (light) theme'

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className={className}>
      {theme === 'light' ? <Moon size={15} aria-hidden /> : <Sun size={15} aria-hidden />}
    </button>
  )
}
