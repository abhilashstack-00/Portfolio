import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Trophy } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'

// The things "lying on the desk" around the hero: screenshots of my projects and two
// small notes. They are decoration only (hidden from screen readers; the real
// projects are described further down the page).
//
// Each item has:
//   place  - Tailwind classes for where it sits (and at which screen sizes it shows)
//   rotate - its tilt in degrees
//   depth  - how far it drifts when the mouse moves (bigger = feels closer)

type Item = { place: string; rotate: number; depth: number; content: ReactNode }

// One screenshot. "name" is the file in public/shots/ without the "-560.webp" ending;
// "widths" are the sizes made by npm run shots. "sizes" tells the browser how wide it
// will be shown, so it downloads the smallest file that still looks sharp.
// "lazy" is for items hidden on phones: hidden lazy images are never downloaded.
function Shot({
  name,
  widths,
  w,
  h,
  sizes,
  lazy = false,
  rounded = 'rounded-xl',
}: {
  name: string
  widths: number[]
  w: number
  h: number
  sizes: string
  lazy?: boolean
  rounded?: string
}) {
  return (
    <img
      src={`/shots/${name}-${widths[0]}.webp`}
      srcSet={widths.map((x) => `/shots/${name}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt=""
      loading={lazy ? 'lazy' : undefined}
      draggable={false}
      className={`h-auto w-full select-none border border-line ${rounded} shadow-card`}
    />
  )
}

const wide = [560, 1080]

const items: Item[] = [
  {
    place: 'left-[-10vw] top-[-2vw] w-[52vw] md:left-[-4vw] md:top-[-5vw] md:w-[30vw] md:max-w-[440px]',
    rotate: -9,
    depth: 18,
    content: <Shot name="envault-board" widths={wide} w={1080} h={675} sizes="(min-width: 768px) 30vw, 52vw" />,
  },
  {
    place: 'right-[-14vw] top-[4vw] w-[56vw] md:right-[-6vw] md:top-[-4vw] md:w-[36vw] md:max-w-[540px]',
    rotate: 7,
    depth: 26,
    content: <Shot name="auction-dark" widths={wide} w={1080} h={675} sizes="(min-width: 768px) 36vw, 56vw" />,
  },
  {
    place: 'hidden md:block left-[4vw] bottom-[7%] w-[9vw] max-w-[130px]',
    rotate: -12,
    depth: 34,
    content: <Shot name="phone-auction-dark" widths={[300]} w={300} h={649} sizes="130px" lazy rounded="rounded-[18px]" />,
  },
  {
    place: 'hidden md:block right-[5vw] bottom-[10%] w-[9vw] max-w-[130px]',
    rotate: 10,
    depth: 30,
    content: <Shot name="phone-krikbuzz" widths={[300]} w={300} h={649} sizes="130px" lazy rounded="rounded-[18px]" />,
  },
  {
    place: 'hidden md:block left-[17vw] bottom-[-7vw] w-[20vw] max-w-[300px]',
    rotate: 5,
    depth: 14,
    content: <Shot name="lobby-light" widths={wide} w={1080} h={675} sizes="20vw" lazy />,
  },
  {
    place: 'hidden xl:block left-[3vw] top-[46%]',
    rotate: -5,
    depth: 40,
    content: (
      <div className="flex items-center gap-2 rounded-lg bg-lime px-3.5 py-2.5 text-sm font-semibold text-on-lime shadow-card">
        <Trophy size={16} aria-hidden />
        Runner-up, TechTriX 2026
      </div>
    ),
  },
  {
    place: 'hidden xl:block right-[3vw] top-[44%]',
    rotate: 4,
    depth: 36,
    content: (
      <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-xs font-medium text-ink-2 shadow-card">
        <span className="size-2 rounded-full bg-lime" />
        135 checks passing
      </div>
    ),
  },
]

export default function DeskObjects() {
  const reduce = useReducedMotion()

  // Where the mouse is, from -0.5 (left/top edge) to 0.5 (right/bottom edge).
  // useSpring smooths it so the items glide instead of jumping.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (reduce) return
    function onMove(e: PointerEvent) {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my, reduce])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {items.map((item, i) => (
        <Floating key={i} item={item} index={i} sx={sx} sy={sy} />
      ))}
    </div>
  )
}

function Floating({ item, index, sx, sy }: { item: Item; index: number; sx: MotionValue<number>; sy: MotionValue<number> }) {
  // Move against the mouse, by "depth" pixels at most.
  const x = useTransform(sx, (v) => v * -item.depth)
  const y = useTransform(sy, (v) => v * -item.depth)

  return (
    <motion.div className={`absolute ${item.place}`} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: item.rotate * 1.6 }}
        animate={{ opacity: 1, scale: 1, rotate: item.rotate }}
        transition={{ duration: 0.8, delay: 0.1 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.content}
      </motion.div>
    </motion.div>
  )
}
