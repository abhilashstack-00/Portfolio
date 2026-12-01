import type { ReactNode } from 'react'

// A block of the right-hand column (About, Experience, Projects).
// On phones the heading sticks to the top of the screen while you scroll that section.
// On large screens the side menu already names it, so the heading is only read by screen readers.
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-20 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-paper/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only">
        <h2 id={`${id}-title`} className="font-mono text-sm font-semibold tracking-wide text-ink">
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}
