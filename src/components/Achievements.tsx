import { Trophy, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { achievements } from '../data/profile'
import Section from './Section'

const icons = { trophy: Trophy, team: Users }

// Awards and roles, as cards side by side (stacked on phones).
// The icon sits in a lime square; the card lifts a little on hover.
export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon]
          return (
            <motion.li
              key={a.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: 'easeOut' }}
              className="rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-lime text-on-lime" aria-hidden>
                  <Icon size={19} />
                </span>
                <span className="font-mono text-xs text-muted">{a.when}</span>
              </div>
              <h3 className="mt-4 font-medium leading-snug text-ink">{a.title}</h3>
              <p className="mt-1 text-sm leading-normal text-muted">{a.text}</p>
            </motion.li>
          )
        })}
      </ul>
    </Section>
  )
}
