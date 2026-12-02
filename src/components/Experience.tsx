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
          <li key={e.title}>
            <div className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-card" />
              <p className="z-10 mt-1 text-sm tabular-nums text-muted sm:col-span-2">{e.when}</p>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-ink">{e.title}</h3>
                <p className="text-sm text-ink-2">{e.place}</p>
                <p className="mt-2 text-sm leading-normal text-muted">{e.text}</p>
                <Tags tags={e.tags} label="Tools used" />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
