import { motion } from 'motion/react'
import { experience } from '../data/profile'
import Section from './Section'
import Tags from './Tags'

// Experience and education as a list: dates on the left, details on the right.
// Hovering one row lifts it onto a soft card and fades the others (large screens only).
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="group/list space-y-12">
        {experience.map((e) => (
          <motion.li
            key={e.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-card" />
              <p className="z-10 mt-1 font-mono text-xs font-medium text-muted sm:col-span-2">{e.when}</p>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-ink">
                  {e.title} <span className="text-muted">·</span> {e.place}
                </h3>
                <p className="mt-2 text-sm leading-normal text-muted">{e.text}</p>
                <Tags tags={e.tags} label="Tools used" />
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
