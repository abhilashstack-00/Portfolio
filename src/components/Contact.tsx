import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { contact, profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import Section from './Section'

// The last section: one clear invitation and the ways to reach me.
// No form yet; email and LinkedIn are enough for a first version.
export default function Contact() {
  // "idle" -> "copied" (or "failed") for 2 seconds after pressing the copy button.
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (copyState === 'idle') return
    const t = window.setTimeout(() => setCopyState('idle'), 2000)
    return () => window.clearTimeout(t)
  }, [copyState])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      // Some browsers block the clipboard (for example on plain http); the email is still visible to copy by hand.
      setCopyState('failed')
    }
  }

  return (
    <Section id="contact" title="Contact">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-8"
      >
        {/* A soft lime glow in the corner, just for depth. */}
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-lime/30 blur-3xl dark:bg-lime/10" />

        <p className="relative text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">{contact.heading}</p>
        <p className="relative mt-3 max-w-lg leading-relaxed text-muted">{contact.text}</p>

        {/* The email address, big, with a copy button next to it. */}
        <div className="relative mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-paper p-2 pl-4">
          <Mail size={18} aria-hidden className="hidden shrink-0 text-muted sm:block" />
          {/* break-all: on a narrow phone the address wraps instead of being cut off. */}
          <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 break-all py-2 font-mono text-[13px] text-ink hover:text-accent sm:text-base">
            {profile.email}
          </a>
          {/* On phones the button shows only the icon; the words come back on wider screens. */}
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm font-medium text-ink-2 transition hover:border-accent hover:text-ink sm:px-3.5"
          >
            {copyState === 'copied' ? <Check size={15} aria-hidden className="text-accent" /> : <Copy size={15} aria-hidden />}
            <span className="hidden sm:inline">
              {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy it by hand' : 'Copy'}
            </span>
          </button>
          {/* Screen readers announce the result of the copy. */}
          <span className="sr-only" aria-live="polite">
            {copyState === 'copied' ? 'Email address copied' : copyState === 'failed' ? 'Could not copy the email address' : ''}
          </span>
        </div>

        <div className="relative mt-5 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-lime px-5 text-sm font-semibold text-on-lime transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <Mail size={16} aria-hidden />
            Send an email
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent"
          >
            <LinkedinIcon size={15} />
            LinkedIn and resume
            <ArrowUpRight size={14} aria-hidden className="text-muted" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-accent"
          >
            <GithubIcon size={15} />
            GitHub
            <ArrowUpRight size={14} aria-hidden className="text-muted" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </motion.div>
    </Section>
  )
}
