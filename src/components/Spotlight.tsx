import { useEffect, useRef } from 'react'

// A faint lime glow that follows the mouse (idea from brittanychiang.com).
// It only shows on large screens with a mouse; the colour comes from --spotlight in index.css.
// The position is written straight to a CSS variable, so React doesn't re-render on every move.
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onMove(e: PointerEvent) {
      ref.current?.style.setProperty('--x', `${e.clientX}px`)
      ref.current?.style.setProperty('--y', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
      style={{ background: 'radial-gradient(600px at var(--x, 50%) var(--y, 30%), var(--spotlight), transparent 80%)' }}
    />
  )
}
