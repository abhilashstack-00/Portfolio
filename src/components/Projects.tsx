import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { projects } from '../data/profile'
import { GithubIcon } from './BrandIcons'
import Section from './Section'
import TableArt from './TableArt'
import Tags from './Tags'

// My projects: picture on the left, story on the right.
// Same hover effect as Experience: the row you point at lifts, the others fade.
// The picture is drawn first (order-1) but comes second in the code, so screen readers
// hear the project name before the picture.
export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="group/list space-y-12">
        {projects.map((p) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-card" />

              <div className="z-10 order-2 sm:col-span-5">
                <h3 className="font-medium leading-snug text-ink">
                  <a href={p.live} target="_blank" rel="noreferrer" className="group/link inline-flex items-baseline hover:text-accent focus-visible:text-accent">
                    {/* This invisible layer makes the whole card clickable on large screens. */}
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded-xl lg:-inset-x-6 lg:block" />
                    {p.name}
                    <ArrowUpRight size={16} aria-hidden className="ml-1 shrink-0 translate-y-0.5 transition group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-normal text-muted">{p.text}</p>
                {p.hardest && (
                  <p className="mt-3 border-l-2 border-lime pl-3 text-sm leading-normal text-ink-2">
                    <span className="font-medium text-ink">Hardest problem: </span>
                    {p.hardest}
                  </p>
                )}
                <Tags tags={p.tags} label="Built with" />
                <div className="relative z-20 mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink hover:text-accent">
                    {p.liveLabel}
                    <ArrowUpRight size={14} aria-hidden />
                    <span className="sr-only">: {p.name} (opens in a new tab)</span>
                  </a>
                  <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-ink">
                    <GithubIcon size={14} />
                    Code
                    <span className="sr-only">: {p.name} on GitHub (opens in a new tab)</span>
                  </a>
                </div>
              </div>

              <div className="z-10 order-1 sm:col-span-3 sm:translate-y-1">
                {p.image ? (
                  <img
                    src={p.image.src}
                    width={p.image.width}
                    height={p.image.height}
                    alt={p.image.alt}
                    loading="lazy"
                    className="h-auto w-full max-w-[260px] rounded-lg border-2 border-line transition group-hover:border-accent/40 sm:max-w-none"
                  />
                ) : p.art === 'tables' ? (
                  <div className="max-w-[260px] sm:max-w-none">
                    <TableArt />
                  </div>
                ) : null}
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
