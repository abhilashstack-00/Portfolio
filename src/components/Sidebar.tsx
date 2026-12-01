import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import ThemeToggle from './ThemeToggle'

// The left column on large screens (idea from brittanychiang.com). It stays in place
// while the right column scrolls, and the menu shows which section you're reading:
// the active item's line grows longer and its text turns dark.
// On phones and tablets it is hidden; each section shows its own heading instead.

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
const ids = sections.map((s) => s.id)

export default function Sidebar() {
  const active = useActiveSection(ids)

  return (
    <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:self-start lg:py-24">
      <div>
        <p className="text-4xl font-semibold tracking-tight text-ink xl:text-5xl">{profile.name}</p>
        <p className="mt-3 text-lg font-medium text-ink-2">{profile.role}</p>
        <p className="mt-4 max-w-xs leading-normal text-muted">{profile.tagline}</p>

        <nav aria-label="Sections" className="mt-16">
          <ul className="w-max">
            {sections.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={on ? 'true' : undefined} className="group flex items-center py-3">
                    <span
                      className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                        on ? 'w-16 bg-ink' : 'w-8 bg-muted group-hover:w-16 group-hover:bg-ink'
                      }`}
                    />
                    <span
                      className={`font-mono text-xs font-medium tracking-wide ${
                        on ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {s.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex items-center gap-5 text-muted">
        <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" title="GitHub" className="transition hover:text-ink">
          <GithubIcon size={22} />
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" title="LinkedIn" className="transition hover:text-ink">
          <LinkedinIcon size={22} />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" title="Email" className="transition hover:text-ink">
          <Mail size={23} aria-hidden />
        </a>
        <span className="h-5 w-px bg-line" aria-hidden />
        <ThemeToggle className="grid size-8 place-items-center rounded-full border border-line transition hover:border-accent hover:text-ink" />
      </div>
    </div>
  )
}
