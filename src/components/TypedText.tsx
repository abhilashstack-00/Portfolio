import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

// Types "text" out one letter at a time, with a blinking bar at the end.
// - Screen readers get the whole sentence at once (the sr-only copy); the typing is hidden from them.
// - An invisible full copy sits underneath, so the page never jumps as lines fill in.
// - With "reduce motion" switched on, the full text shows straight away.
export default function TypedText({ text, delay = 600, speed = 22 }: { text: string; delay?: number; speed?: number }) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduce) return
    // Wait "delay" ms, then add one letter every "speed" ms until the text is complete.
    let shownSoFar = 0
    let interval = 0
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        shownSoFar += 1
        setCount(shownSoFar)
        if (shownSoFar >= text.length) window.clearInterval(interval)
      }, speed)
    }, delay)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [text, delay, speed, reduce])

  const shown = reduce ? text : text.slice(0, count)

  return (
    <span className="grid">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {text}
      </span>
      <span aria-hidden className="col-start-1 row-start-1">
        {shown}
        <span className="caret ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] rounded-sm bg-lime" />
      </span>
    </span>
  )
}
