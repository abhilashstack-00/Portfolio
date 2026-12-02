import { achievements } from '../data/profile'
import Section from './Section'

// Awards and roles, laid out like Experience: the year on the left, the details on the right.
export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ul className="space-y-8">
        {achievements.map((a) => (
          <li key={a.title} className="grid gap-2 sm:grid-cols-8 sm:gap-8 md:gap-4">
            <p className="mt-1 text-sm tabular-nums text-muted sm:col-span-2">{a.when}</p>
            <div className="sm:col-span-6">
              <h3 className="font-medium leading-snug text-ink">{a.title}</h3>
              <p className="mt-1 text-sm leading-normal text-muted">{a.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
