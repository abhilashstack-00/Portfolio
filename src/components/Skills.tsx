import { skills } from '../data/profile'
import Section from './Section'
import Tags from './Tags'

// Skills in four groups: the group name on the left (like the dates in Experience),
// the tools as pills on the right.
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="divide-y divide-line border-y border-line">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-3 py-5 sm:grid-cols-8 sm:gap-4">
            <h3 className="text-sm font-medium text-ink-2 sm:col-span-2 sm:pt-1">{s.group}</h3>
            <Tags tags={s.items} label={`${s.group} skills`} className="sm:col-span-6" />
          </div>
        ))}
      </div>
    </Section>
  )
}
