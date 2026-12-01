import { motion } from 'motion/react'
import { skills } from '../data/profile'
import Section from './Section'
import Tags from './Tags'

// Skills in four groups: the group name on the left (like the dates in Experience),
// the tools as pills on the right. Each row fades in as it scrolls into view.
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="divide-y divide-line border-y border-line">
        {skills.map((s, i) => (
          <motion.div
            key={s.group}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
            className="grid gap-3 py-5 sm:grid-cols-8 sm:gap-4"
          >
            <h3 className="font-mono text-xs font-medium text-muted sm:col-span-2 sm:pt-1.5">{s.group}</h3>
            <Tags tags={s.items} label={`${s.group} skills`} className="sm:col-span-6" />
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
