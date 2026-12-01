import { about } from '../data/profile'
import Section from './Section'

// Short paragraphs about me. In each paragraph from profile.ts, every second piece of
// text is highlighted (index 1, 3, 5...), so the data file needs no HTML.
export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 leading-relaxed text-muted">
        {about.map((parts, i) => (
          <p key={i}>
            {parts.map((part, j) =>
              j % 2 === 1 ? (
                <strong key={j} className="font-medium text-ink">
                  {part}
                </strong>
              ) : (
                <span key={j}>{part}</span>
              ),
            )}
          </p>
        ))}
      </div>
    </Section>
  )
}
