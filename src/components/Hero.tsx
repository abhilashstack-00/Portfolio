import { ArrowDown, FileText, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import DeskObjects from './DeskObjects'
import ThemeToggle from './ThemeToggle'
import TypedText from './TypedText'

// The first screen. Layout idea from attiq.design: a small centred identity
// (avatar, name, a row of pill buttons) and one big typed sentence, with my
// project screenshots scattered around the edges like objects on a desk.

// The round icon buttons add px-0! to it: without the "!" the side padding here wins and squeezes the icon.
// The two text buttons hide their icon on phones, so the whole row fits on one line.
const pill =
  'inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-medium text-ink-2 shadow-sm transition hover:border-accent hover:text-ink'

// Fades each block up, one after the other.
function rise(step: number) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: 0.15 + step * 0.08, ease: 'easeOut' as const },
  }
}

export default function Hero() {
  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-24 pt-56 sm:pt-64 md:pt-24"
    >
      <DeskObjects />

      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <motion.div
          {...rise(0)}
          className="grid size-16 place-items-center rounded-full bg-lime text-lg font-semibold tracking-tight text-on-lime ring-4 ring-surface shadow-card"
          aria-hidden
        >
          {profile.initials}
        </motion.div>

        {/* The name does not fade in: it shows the moment the page draws. Lighthouse
            measures when the biggest text appears, and a fade made that 0.7 s later. */}
        <h1 className="mt-4 text-2xl font-medium tracking-tight text-ink">{profile.name}</h1>

        <motion.nav {...rise(2)} aria-label="Contact" className="mt-5 flex flex-wrap justify-center gap-2">
          <a href={`mailto:${profile.email}`} className={pill}>
            <Mail size={14} aria-hidden className="hidden sm:block" />
            Get in touch
          </a>
          <a href={profile.links.resume} target="_blank" rel="noreferrer" className={pill}>
            <FileText size={14} aria-hidden className="hidden sm:block" />
            Resume
            <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
          <IconPill href={profile.links.linkedin} label="LinkedIn">
            <LinkedinIcon size={14} />
          </IconPill>
          <IconPill href={profile.links.github} label="GitHub">
            <GithubIcon size={14} />
          </IconPill>
          <ThemeToggle className={`${pill} w-9 justify-center px-0!`} />
        </motion.nav>

        <motion.p
          {...rise(3)}
          className="mt-10 text-[26px] font-medium leading-snug tracking-tight text-ink sm:text-[32px] lg:text-[34px]"
        >
          <TypedText text={profile.intro} />
        </motion.p>

        <motion.p
          {...rise(4)}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime/20 px-3.5 py-1.5 text-sm font-medium text-accent dark:bg-lime/10"
        >
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full rounded-full bg-lime motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-lime ring-1 ring-accent/40" />
          </span>
          {profile.status}
        </motion.p>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 text-xs text-muted transition hover:text-ink"
      >
        Scroll
        <ArrowDown size={13} aria-hidden className="motion-safe:animate-bounce" />
      </a>
    </header>
  )
}

// A round button with just an icon. The label is read out by screen readers and
// shown as a tooltip on hover.
function IconPill({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`} title={label} className={`${pill} w-9 justify-center px-0!`}>
      {children}
    </a>
  )
}
