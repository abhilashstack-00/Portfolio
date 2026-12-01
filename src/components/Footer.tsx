// The small print at the end of the right column, with credit for the design ideas.
export default function Footer() {
  return (
    <footer className="max-w-md pb-16 text-sm text-muted sm:pb-0">
      <p>
        Designed and built by Abhilash K with React, Tailwind CSS and Motion. Layout ideas from{' '}
        <a href="https://brittanychiang.com/" target="_blank" rel="noreferrer" className="font-medium text-ink-2 hover:text-accent">
          Brittany Chiang
        </a>{' '}
        and{' '}
        <a href="https://www.attiq.design/" target="_blank" rel="noreferrer" className="font-medium text-ink-2 hover:text-accent">
          Attiq R.
        </a>
      </p>
    </footer>
  )
}
